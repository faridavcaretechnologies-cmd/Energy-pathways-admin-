const fs = require('fs');

const levRows = [
  { id: "t1", label: "Level 1", color: "bg-gray-400" },
  { id: "t2", label: "Level 2 (BAU)", color: "bg-blue-500" },
  { id: "t3", label: "Level 3", color: "bg-emerald-500" },
  { id: "t4", label: "Level 4", color: "bg-purple-500" }
];

const trajRows = [
  { id: "t1", label: "Trajectory 1", color: "bg-gray-400" },
  { id: "t2", label: "Trajectory 2", color: "bg-blue-500" },
  { id: "t3", label: "Trajectory 3", color: "bg-emerald-500" },
  { id: "t4", label: "Trajectory 4", color: "bg-purple-500" }
];

const scenRows = [
  { id: "s1", label: "Point Forecast", color: "bg-blue-500" },
  { id: "s2", label: "High Scenario", color: "bg-rose-500" },
  { id: "s3", label: "Low Scenario", color: "bg-emerald-500" }
];

const hRows = [
  { id: "t1", label: "Trajectory 1 (Coal Dominant)", color: "bg-gray-700" },
  { id: "t2", label: "Trajectory 2 (Gas Transition)", color: "bg-blue-500" },
  { id: "t3", label: "Trajectory 3 (Clean Mix)", color: "bg-emerald-500" },
  { id: "t4", label: "Trajectory 4 (Green H2 Dominant)", color: "bg-purple-500" }
];

const tRows = [
  { id: "t1", label: "Trajectory 1 (No Rise)", color: "bg-blue-400" },
  { id: "t2", label: "Trajectory 2 (Medium Rise)", color: "bg-amber-500" },
  { id: "t3", label: "Trajectory 3 (High Rise)", color: "bg-red-500" }
];

function makeTableBlock({ num, title, subtitle, unit, prefix, rows, yearsConst }) {
  return `
    <div className="p-4 rounded-xl border border-gray-200 bg-gray-50/40 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 border-b border-gray-200 gap-2">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-blue-600 text-white font-bold text-xs">
            ${num}
          </span>
          <h3 className="text-sm font-bold text-gray-900">
            ${title}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          ${subtitle ? `<span className="text-[11px] font-semibold text-gray-500 hidden sm:inline">${subtitle}</span>` : ''}
          <span className="text-xs font-bold text-blue-800 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
            Unit: ${unit}
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse min-w-[650px]">
          <thead>
            <tr className="border-b border-gray-200 text-gray-500 uppercase font-semibold">
              <th className="py-2 px-3 w-44">Trajectory / Scenario</th>
              {${yearsConst}.map((yr) => (
                <th key={yr} className="py-2 px-2 text-center text-gray-700 font-bold">
                  {yr}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            ${rows.map(r => `
              <tr key="${r.id}" className="hover:bg-blue-50/20 transition">
                <td className="py-2.5 px-3 font-semibold text-gray-800">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full ${r.color || 'bg-blue-500'}"></span>
                    <span>${r.label}</span>
                  </div>
                </td>
                {${yearsConst}.map((yr) => {
                  const key = \`${prefix}_${r.id}_\${yr}\`;
                  return (
                    <td key={yr} className="py-2 px-2">
                      <input
                        type="text"
                        value={getValue(key)}
                        onChange={(e) => handleInputChange(key, e.target.value)}
                        className="w-full text-center text-xs py-1.5 px-2 bg-white border border-gray-200 rounded-lg hover:border-gray-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 font-medium transition"
                      />
                    </td>
                  );
                })}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// 1. WasteUpdateForm (Sheet VI)
fs.writeFileSync('src/pages/data/WasteUpdateForm.jsx', `import { useState } from "react";
import {
  FiTrash2,
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiSliders
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  WASTE_YEARS,
  WASTE_TRAJECTORIES,
  INITIAL_WASTE_VALUES
} from "./wasteDataConfig";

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

const WasteUpdateForm = () => {
  const [formData, setFormData] = useState(INITIAL_WASTE_VALUES);
  const [cardOpen, setCardOpen] = useState({ conv: true, fuel: true });

  const toggleCard = (k) => setCardOpen((p) => ({ ...p, [k]: !p[k] }));
  const handleInputChange = (k, v) => setFormData((p) => ({ ...p, [k]: v }));
  const getValue = (k) => formData[k] ?? "";

  const handleResetToExcel = () => {
    setFormData(INITIAL_WASTE_VALUES);
    toast("info", "Reset Complete", "All values restored to Excel Sheet VI defaults.");
  };

  const handleClearAll = () => {
    setFormData({});
    toast("warning", "Inputs Cleared", "All Sheet VI input fields have been cleared.");
  };

  const handleSave = () => {
    toast("success", "Sheet VI Saved", "Waste to Energy projection values saved successfully.");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all duration-200">
        <div onClick={() => toggleCard("conv")} className="flex items-center justify-between cursor-pointer select-none group">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiTrash2 className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-amber-600 transition">
                  1. Waste Conversion Factor (%) - Urban
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                  Excel Sheet VI
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Municipal Solid Waste (MSW) conversion trajectory across ambition levels</p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.conv ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>
        {cardOpen.conv && (
          <div className="mt-4 pt-4 border-t border-gray-100 animate-in fade-in duration-150">
            ${makeTableBlock({
              num: "6.1",
              title: "MSW Urban Conversion Factor (%)",
              subtitle: "Trajectories 1 to 4",
              unit: "%",
              prefix: "vi_conv",
              rows: trajRows,
              yearsConst: "WASTE_YEARS"
            })}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all duration-200">
        <div onClick={() => toggleCard("fuel")} className="flex items-center justify-between cursor-pointer select-none group">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiSliders className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-emerald-600 transition">
                  2. Fuel Usage &amp; Electricity Generation Splits
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Energy Output Splits
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Share of converted waste channeled into fuel vs electricity generation</p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.fuel ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>
        {cardOpen.fuel && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-in fade-in duration-150">
            ${makeTableBlock({
              num: "6.2",
              title: "Fuel Usage (%)",
              subtitle: "Refuse Derived Fuel Share",
              unit: "%",
              prefix: "vi_fuel",
              rows: trajRows,
              yearsConst: "WASTE_YEARS"
            })}
            ${makeTableBlock({
              num: "6.3",
              title: "Electricity Generation (%)",
              subtitle: "Power Generation Share",
              unit: "%",
              prefix: "vi_elec",
              rows: trajRows,
              yearsConst: "WASTE_YEARS"
            })}
            ${makeTableBlock({
              num: "6.4",
              title: "Combined Heat & Power (CHP) (%)",
              subtitle: "Cogeneration Penetration",
              unit: "%",
              prefix: "vi_chp",
              rows: trajRows,
              yearsConst: "WASTE_YEARS"
            })}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-4 z-10">
        <div className="flex items-center gap-2">
          <button type="button" onClick={handleResetToExcel} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition">
            <FiRotateCcw className="text-sm" />
            <span>Reset to Excel VI Defaults</span>
          </button>
          <button type="button" onClick={handleClearAll} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition">
            <span>Clear Inputs</span>
          </button>
        </div>
        <button type="button" onClick={handleSave} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 active:scale-[0.99] transition">
          <FiSave className="text-base" />
          <span>Save Sheet VI Data</span>
        </button>
      </div>
    </div>
  );
};

export default WasteUpdateForm;
`);

// 2. HydrogenUpdateForm (Sheet VIII)
fs.writeFileSync('src/pages/data/HydrogenUpdateForm.jsx', `import { useState } from "react";
import {
  FiZap,
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiSliders
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  HYDROGEN_YEARS,
  HYDROGEN_TRAJECTORIES,
  INITIAL_HYDROGEN_VALUES
} from "./hydrogenDataConfig";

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

const HydrogenUpdateForm = () => {
  const [formData, setFormData] = useState(INITIAL_HYDROGEN_VALUES);
  const [cardOpen, setCardOpen] = useState(true);

  const handleInputChange = (k, v) => setFormData((p) => ({ ...p, [k]: v }));
  const getValue = (k) => formData[k] ?? "";

  const handleResetToExcel = () => {
    setFormData(INITIAL_HYDROGEN_VALUES);
    toast("info", "Reset Complete", "All values restored to Excel Sheet VIII defaults.");
  };

  const handleClearAll = () => {
    setFormData({});
    toast("warning", "Inputs Cleared", "All Sheet VIII input fields have been cleared.");
  };

  const handleSave = () => {
    toast("success", "Sheet VIII Saved", "Hydrogen production projection values saved successfully.");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all duration-200">
        <div onClick={() => setCardOpen(!cardOpen)} className="flex items-center justify-between cursor-pointer select-none group">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiZap className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-cyan-600 transition">
                  Hydrogen Production Technology Penetration (%)
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-cyan-50 text-cyan-700 border border-cyan-200">
                  Excel Sheet VIII
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Production technology shares: Coal Reforming, Gas Reforming, Electrolysis &amp; Biogas</p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-in fade-in duration-150">
            ${makeTableBlock({
              num: "8.1",
              title: "Coal Reforming Share (%)",
              subtitle: "Brown Hydrogen",
              unit: "%",
              prefix: "viii_coal",
              rows: hRows,
              yearsConst: "HYDROGEN_YEARS"
            })}

            ${makeTableBlock({
              num: "8.2",
              title: "Gas Reforming Share (%)",
              subtitle: "Grey/Blue Hydrogen with SMR",
              unit: "%",
              prefix: "viii_gas",
              rows: hRows,
              yearsConst: "HYDROGEN_YEARS"
            })}

            ${makeTableBlock({
              num: "8.3",
              title: "Electrolysis Share (%)",
              subtitle: "Green Hydrogen from Renewable Power",
              unit: "%",
              prefix: "viii_elec",
              rows: hRows,
              yearsConst: "HYDROGEN_YEARS"
            })}

            ${makeTableBlock({
              num: "8.4",
              title: "Biogas Reforming Share (%)",
              subtitle: "Bio-Hydrogen Production",
              unit: "%",
              prefix: "viii_bio",
              rows: hRows,
              yearsConst: "HYDROGEN_YEARS"
            })}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-4 z-10">
        <div className="flex items-center gap-2">
          <button type="button" onClick={handleResetToExcel} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition">
            <FiRotateCcw className="text-sm" />
            <span>Reset to Excel VIII Defaults</span>
          </button>
          <button type="button" onClick={handleClearAll} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition">
            <span>Clear Inputs</span>
          </button>
        </div>
        <button type="button" onClick={handleSave} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 active:scale-[0.99] transition">
          <FiSave className="text-base" />
          <span>Save Sheet VIII Data</span>
        </button>
      </div>
    </div>
  );
};

export default HydrogenUpdateForm;
`);

// 3. TemperatureUpdateForm (Sheet IX)
fs.writeFileSync('src/pages/data/TemperatureUpdateForm.jsx', `import { useState } from "react";
import {
  FiSun,
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  TEMPERATURE_YEARS,
  TEMPERATURE_TRAJECTORIES,
  INITIAL_TEMPERATURE_VALUES
} from "./temperatureDataConfig";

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

const TemperatureUpdateForm = () => {
  const [formData, setFormData] = useState(INITIAL_TEMPERATURE_VALUES);
  const [cardOpen, setCardOpen] = useState(true);

  const handleInputChange = (k, v) => setFormData((p) => ({ ...p, [k]: v }));
  const getValue = (k) => formData[k] ?? "";

  const handleResetToExcel = () => {
    setFormData(INITIAL_TEMPERATURE_VALUES);
    toast("info", "Reset Complete", "All values restored to Excel Sheet IX defaults.");
  };

  const handleClearAll = () => {
    setFormData({});
    toast("warning", "Inputs Cleared", "All Sheet IX input fields have been cleared.");
  };

  const handleSave = () => {
    toast("success", "Sheet IX Saved", "Temperature projection values saved successfully.");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all duration-200">
        <div onClick={() => setCardOpen(!cardOpen)} className="flex items-center justify-between cursor-pointer select-none group">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiSun className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-red-600 transition">
                  Climate &amp; Temperature Rise Scenarios
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-red-50 text-red-700 border border-red-200">
                  Excel Sheet IX
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Projected mean temperature rise affecting HVAC cooling loads and agricultural demand</p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen && (
          <div className="mt-4 pt-4 border-t border-gray-100 animate-in fade-in duration-150">
            ${makeTableBlock({
              num: "9.1",
              title: "Mean Temperature Rise Trajectories",
              subtitle: "Degrees Celsius (°C)",
              unit: "°C",
              prefix: "ix_temp",
              rows: tRows,
              yearsConst: "TEMPERATURE_YEARS"
            })}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-4 z-10">
        <div className="flex items-center gap-2">
          <button type="button" onClick={handleResetToExcel} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition">
            <FiRotateCcw className="text-sm" />
            <span>Reset to Excel IX Defaults</span>
          </button>
          <button type="button" onClick={handleClearAll} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition">
            <span>Clear Inputs</span>
          </button>
        </div>
        <button type="button" onClick={handleSave} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 active:scale-[0.99] transition">
          <FiSave className="text-base" />
          <span>Save Sheet IX Data</span>
        </button>
      </div>
    </div>
  );
};

export default TemperatureUpdateForm;
`);

// 4. BuildingsUpdateForm (Sheet X)
fs.writeFileSync('src/pages/data/BuildingsUpdateForm.jsx', `import { useState } from "react";
import {
  FiHome,
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiSliders
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  BUILDINGS_YEARS,
  BUILDINGS_TRAJECTORIES,
  INITIAL_BUILDINGS_VALUES
} from "./buildingsDataConfig";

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

const BuildingsUpdateForm = () => {
  const [formData, setFormData] = useState(INITIAL_BUILDINGS_VALUES);
  const [cardOpen, setCardOpen] = useState({ res: true, comm: true });

  const toggleCard = (k) => setCardOpen((p) => ({ ...p, [k]: !p[k] }));
  const handleInputChange = (k, v) => setFormData((p) => ({ ...p, [k]: v }));
  const getValue = (k) => formData[k] ?? "";

  const handleResetToExcel = () => {
    setFormData(INITIAL_BUILDINGS_VALUES);
    toast("info", "Reset Complete", "All values restored to Excel Sheet X defaults.");
  };

  const handleClearAll = () => {
    setFormData({});
    toast("warning", "Inputs Cleared", "All Sheet X input fields have been cleared.");
  };

  const handleSave = () => {
    toast("success", "Sheet X Saved", "Residential & Commercial building projection values saved successfully.");
  };

  return (
    <div className="space-y-6">
      {/* Residential */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all duration-200">
        <div onClick={() => toggleCard("res")} className="flex items-center justify-between cursor-pointer select-none group">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiHome className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition">
                  1. Residential Buildings: Urban Planning &amp; Smart Interventions
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                  Excel Sheet X.a
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">High rise vs horizontal development floor space &amp; smart building efficiency</p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.res ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>
        {cardOpen.res && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-in fade-in duration-150">
            ${makeTableBlock({
              num: "1.1",
              title: "High Rise Development Share (%)",
              subtitle: "Urban Residential Floor Space",
              unit: "%",
              prefix: "x_res_high",
              rows: levRows,
              yearsConst: "BUILDINGS_YEARS"
            })}
            ${makeTableBlock({
              num: "1.2",
              title: "Horizontal Development Share (%)",
              subtitle: "Urban Residential Floor Space",
              unit: "%",
              prefix: "x_res_horiz",
              rows: levRows,
              yearsConst: "BUILDINGS_YEARS"
            })}
            ${makeTableBlock({
              num: "1.3",
              title: "Smart Building Interventions in Residential New Stock (%)",
              subtitle: "Energy Efficient Envelope & Smart Metering",
              unit: "%",
              prefix: "x_res_smart",
              rows: levRows,
              yearsConst: "BUILDINGS_YEARS"
            })}
          </div>
        )}
      </div>

      {/* Commercial */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all duration-200">
        <div onClick={() => toggleCard("comm")} className="flex items-center justify-between cursor-pointer select-none group">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiSliders className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-purple-600 transition">
                  2. Commercial Buildings: Smart Building Interventions
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-200">
                  Excel Sheet X.b
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Penetration of ECBC standards, smart HVAC &amp; smart lighting in commercial real estate</p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.comm ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>
        {cardOpen.comm && (
          <div className="mt-4 pt-4 border-t border-gray-100 animate-in fade-in duration-150">
            ${makeTableBlock({
              num: "2.1",
              title: "Smart Interventions in Commercial Buildings (%)",
              subtitle: "ECBC Envelope & Connected Sensors",
              unit: "%",
              prefix: "x_comm_smart",
              rows: levRows,
              yearsConst: "BUILDINGS_YEARS"
            })}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-4 z-10">
        <div className="flex items-center gap-2">
          <button type="button" onClick={handleResetToExcel} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition">
            <FiRotateCcw className="text-sm" />
            <span>Reset to Excel X Defaults</span>
          </button>
          <button type="button" onClick={handleClearAll} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition">
            <span>Clear Inputs</span>
          </button>
        </div>
        <button type="button" onClick={handleSave} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 active:scale-[0.99] transition">
          <FiSave className="text-base" />
          <span>Save Sheet X Data</span>
        </button>
      </div>
    </div>
  );
};

export default BuildingsUpdateForm;
`);

// 5. IndustryUpdateForm (Sheet XI)
fs.writeFileSync('src/pages/data/IndustryUpdateForm.jsx', `import { useState } from "react";
import {
  FiTool,
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiSliders
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  INDUSTRY_YEARS,
  INDUSTRY_TRAJECTORIES,
  INITIAL_INDUSTRY_VALUES
} from "./industryDataConfig";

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

const IndustryUpdateForm = () => {
  const [formData, setFormData] = useState(INITIAL_INDUSTRY_VALUES);
  const [cardOpen, setCardOpen] = useState(true);

  const handleInputChange = (k, v) => setFormData((p) => ({ ...p, [k]: v }));
  const getValue = (k) => formData[k] ?? "";

  const handleResetToExcel = () => {
    setFormData(INITIAL_INDUSTRY_VALUES);
    toast("info", "Reset Complete", "All values restored to Excel Sheet XI defaults.");
  };

  const handleClearAll = () => {
    setFormData({});
    toast("warning", "Inputs Cleared", "All Sheet XI input fields have been cleared.");
  };

  const handleSave = () => {
    toast("success", "Sheet XI Saved", "Industry Specific Energy Consumption values saved successfully.");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all duration-200">
        <div onClick={() => setCardOpen(!cardOpen)} className="flex items-center justify-between cursor-pointer select-none group">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiTool className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition">
                  Industry Specific Energy Consumption (SEC) &amp; Fuel Savings
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-orange-50 text-orange-700 border border-orange-200">
                  Excel Sheet XI
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Energy intensity per unit of output across heavy industry subsectors</p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-in fade-in duration-150">
            ${makeTableBlock({
              num: "11.1",
              title: "Cement Sector SEC (GJ/tonne)",
              subtitle: "Specific Energy Consumption per Tonne Cement",
              unit: "GJ/t",
              prefix: "xi_cement",
              rows: levRows,
              yearsConst: "INDUSTRY_YEARS"
            })}

            ${makeTableBlock({
              num: "11.2",
              title: "Fertilizer Sector SEC (GJ/tonne)",
              subtitle: "Specific Energy Consumption per Tonne Fertilizer",
              unit: "GJ/t",
              prefix: "xi_fert",
              rows: levRows,
              yearsConst: "INDUSTRY_YEARS"
            })}

            ${makeTableBlock({
              num: "11.3",
              title: "Refinery Sector SEC (GJ/tonne)",
              subtitle: "Throughput Energy Intensity",
              unit: "GJ/t",
              prefix: "xi_ref",
              rows: levRows,
              yearsConst: "INDUSTRY_YEARS"
            })}

            ${makeTableBlock({
              num: "11.4",
              title: "Iron & Steel Sector SEC (GJ/tonne)",
              subtitle: "Crude Steel Energy Intensity",
              unit: "GJ/t",
              prefix: "xi_steel",
              rows: levRows,
              yearsConst: "INDUSTRY_YEARS"
            })}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-4 z-10">
        <div className="flex items-center gap-2">
          <button type="button" onClick={handleResetToExcel} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition">
            <FiRotateCcw className="text-sm" />
            <span>Reset to Excel XI Defaults</span>
          </button>
          <button type="button" onClick={handleClearAll} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition">
            <span>Clear Inputs</span>
          </button>
        </div>
        <button type="button" onClick={handleSave} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 active:scale-[0.99] transition">
          <FiSave className="text-base" />
          <span>Save Sheet XI Data</span>
        </button>
      </div>
    </div>
  );
};

export default IndustryUpdateForm;
`);

// 6. TransportUpdateForm (Sheet XII)
fs.writeFileSync('src/pages/data/TransportUpdateForm.jsx', `import { useState } from "react";
import {
  FiTruck,
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiSliders
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  TRANSPORT_YEARS,
  TRANSPORT_TRAJECTORIES,
  INITIAL_TRANSPORT_VALUES
} from "./transportDataConfig";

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

const TransportUpdateForm = () => {
  const [formData, setFormData] = useState(INITIAL_TRANSPORT_VALUES);
  const [cardOpen, setCardOpen] = useState({ pass: true, frt: true });

  const toggleCard = (k) => setCardOpen((p) => ({ ...p, [k]: !p[k] }));
  const handleInputChange = (k, v) => setFormData((p) => ({ ...p, [k]: v }));
  const getValue = (k) => formData[k] ?? "";

  const handleResetToExcel = () => {
    setFormData(INITIAL_TRANSPORT_VALUES);
    toast("info", "Reset Complete", "All values restored to Excel Sheet XII defaults.");
  };

  const handleClearAll = () => {
    setFormData({});
    toast("warning", "Inputs Cleared", "All Sheet XII input fields have been cleared.");
  };

  const handleSave = () => {
    toast("success", "Sheet XII Saved", "Transport modal share projection values saved successfully.");
  };

  return (
    <div className="space-y-6">
      {/* Passenger Transport */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all duration-200">
        <div onClick={() => toggleCard("pass")} className="flex items-center justify-between cursor-pointer select-none group">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiTruck className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition">
                  1. Passenger Transport Modal Shares (%)
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  Excel Sheet XII.a
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Share of passenger-km between Road and Rail transport</p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.pass ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>
        {cardOpen.pass && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-in fade-in duration-150">
            ${makeTableBlock({
              num: "12.1",
              title: "Road Passenger Share (%)",
              subtitle: "Modal split of passenger travel",
              unit: "%",
              prefix: "xii_pass_road",
              rows: levRows,
              yearsConst: "TRANSPORT_YEARS"
            })}
            ${makeTableBlock({
              num: "12.2",
              title: "Rail Passenger Share (%)",
              subtitle: "Modal split of passenger travel",
              unit: "%",
              prefix: "xii_pass_rail",
              rows: levRows,
              yearsConst: "TRANSPORT_YEARS"
            })}
          </div>
        )}
      </div>

      {/* Freight Transport */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all duration-200">
        <div onClick={() => toggleCard("frt")} className="flex items-center justify-between cursor-pointer select-none group">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiSliders className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-emerald-600 transition">
                  2. Freight Transport Modal Shares (%)
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Excel Sheet XII.b
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Share of tonne-km between Road and Rail logistics</p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.frt ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>
        {cardOpen.frt && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-in fade-in duration-150">
            ${makeTableBlock({
              num: "12.3",
              title: "Road Freight Share (%)",
              subtitle: "Truck and LCV logistics share",
              unit: "%",
              prefix: "xii_frt_road",
              rows: levRows,
              yearsConst: "TRANSPORT_YEARS"
            })}
            ${makeTableBlock({
              num: "12.4",
              title: "Rail Freight Share (%)",
              subtitle: "Freight corridor logistics share",
              unit: "%",
              prefix: "xii_frt_rail",
              rows: levRows,
              yearsConst: "TRANSPORT_YEARS"
            })}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-4 z-10">
        <div className="flex items-center gap-2">
          <button type="button" onClick={handleResetToExcel} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition">
            <FiRotateCcw className="text-sm" />
            <span>Reset to Excel XII Defaults</span>
          </button>
          <button type="button" onClick={handleClearAll} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition">
            <span>Clear Inputs</span>
          </button>
        </div>
        <button type="button" onClick={handleSave} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 active:scale-[0.99] transition">
          <FiSave className="text-base" />
          <span>Save Sheet XII Data</span>
        </button>
      </div>
    </div>
  );
};

export default TransportUpdateForm;
`);

// 7. CookingUpdateForm (Sheet XIII)
fs.writeFileSync('src/pages/data/CookingUpdateForm.jsx', `import { useState } from "react";
import {
  FiZap,
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiSliders
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  COOKING_YEARS,
  COOKING_TRAJECTORIES,
  INITIAL_COOKING_VALUES
} from "./cookingDataConfig";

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

const CookingUpdateForm = () => {
  const [formData, setFormData] = useState(INITIAL_COOKING_VALUES);
  const [cardOpen, setCardOpen] = useState({ urb: true, rur: true });

  const toggleCard = (k) => setCardOpen((p) => ({ ...p, [k]: !p[k] }));
  const handleInputChange = (k, v) => setFormData((p) => ({ ...p, [k]: v }));
  const getValue = (k) => formData[k] ?? "";

  const handleResetToExcel = () => {
    setFormData(INITIAL_COOKING_VALUES);
    toast("info", "Reset Complete", "All values restored to Excel Sheet XIII defaults.");
  };

  const handleClearAll = () => {
    setFormData({});
    toast("warning", "Inputs Cleared", "All Sheet XIII input fields have been cleared.");
  };

  const handleSave = () => {
    toast("success", "Sheet XIII Saved", "Cooking technology share projection values saved successfully.");
  };

  return (
    <div className="space-y-6">
      {/* Urban Cooking */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all duration-200">
        <div onClick={() => toggleCard("urb")} className="flex items-center justify-between cursor-pointer select-none group">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiZap className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-rose-600 transition">
                  1. Urban Cooking Technology Penetration (%)
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
                  Excel Sheet XIII.a
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Penetration of LPG cylinders, induction electric stoves and piped natural gas (PNG)</p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.urb ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>
        {cardOpen.urb && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-in fade-in duration-150">
            ${makeTableBlock({
              num: "13.1",
              title: "Urban LPG Penetration (%)",
              subtitle: "LPG Cookstove Share",
              unit: "%",
              prefix: "xiii_urb_lpg",
              rows: trajRows,
              yearsConst: "COOKING_YEARS"
            })}
            ${makeTableBlock({
              num: "13.2",
              title: "Urban Electricity (Induction) Penetration (%)",
              subtitle: "Clean Electric Cooking",
              unit: "%",
              prefix: "xiii_urb_elec",
              rows: trajRows,
              yearsConst: "COOKING_YEARS"
            })}
          </div>
        )}
      </div>

      {/* Rural Cooking */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all duration-200">
        <div onClick={() => toggleCard("rur")} className="flex items-center justify-between cursor-pointer select-none group">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiSliders className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-emerald-600 transition">
                  2. Rural Cooking Technology Penetration (%)
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Excel Sheet XIII.a
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Transition away from traditional solid biomass towards LPG and clean fuels</p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen.rur ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>
        {cardOpen.rur && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-in fade-in duration-150">
            ${makeTableBlock({
              num: "13.3",
              title: "Rural LPG Penetration (%)",
              subtitle: "Pradhan Mantri Ujjwala Yojana uptake",
              unit: "%",
              prefix: "xiii_rur_lpg",
              rows: trajRows,
              yearsConst: "COOKING_YEARS"
            })}
            ${makeTableBlock({
              num: "13.4",
              title: "Rural Biomass / Firewood (%)",
              subtitle: "Traditional Solid Fuel Cooking",
              unit: "%",
              prefix: "xiii_rur_bio",
              rows: trajRows,
              yearsConst: "COOKING_YEARS"
            })}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-4 z-10">
        <div className="flex items-center gap-2">
          <button type="button" onClick={handleResetToExcel} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition">
            <FiRotateCcw className="text-sm" />
            <span>Reset to Excel XIII Defaults</span>
          </button>
          <button type="button" onClick={handleClearAll} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition">
            <span>Clear Inputs</span>
          </button>
        </div>
        <button type="button" onClick={handleSave} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 active:scale-[0.99] transition">
          <FiSave className="text-base" />
          <span>Save Sheet XIII Data</span>
        </button>
      </div>
    </div>
  );
};

export default CookingUpdateForm;
`);

// 8. AgricultureUpdateForm (Sheet XIV)
fs.writeFileSync('src/pages/data/AgricultureUpdateForm.jsx', `import { useState } from "react";
import {
  FiSun,
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiSliders
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  AGRICULTURE_YEARS,
  AGRICULTURE_TRAJECTORIES,
  INITIAL_AGRICULTURE_VALUES
} from "./agricultureDataConfig";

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

const AgricultureUpdateForm = () => {
  const [formData, setFormData] = useState(INITIAL_AGRICULTURE_VALUES);
  const [cardOpen, setCardOpen] = useState(true);

  const handleInputChange = (k, v) => setFormData((p) => ({ ...p, [k]: v }));
  const getValue = (k) => formData[k] ?? "";

  const handleResetToExcel = () => {
    setFormData(INITIAL_AGRICULTURE_VALUES);
    toast("info", "Reset Complete", "All values restored to Excel Sheet XIV defaults.");
  };

  const handleClearAll = () => {
    setFormData({});
    toast("warning", "Inputs Cleared", "All Sheet XIV input fields have been cleared.");
  };

  const handleSave = () => {
    toast("success", "Sheet XIV Saved", "Agriculture projection values saved successfully.");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all duration-200">
        <div onClick={() => setCardOpen(!cardOpen)} className="flex items-center justify-between cursor-pointer select-none group">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-lime-50 text-lime-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiSun className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-lime-600 transition">
                  Agriculture Sector: Tractors, Diesel Demand &amp; Pumping
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-lime-50 text-lime-700 border border-lime-200">
                  Excel Sheet XIV
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Farm mechanization, diesel consumption &amp; solar/electric irrigation pump penetration</p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-in fade-in duration-150">
            ${makeTableBlock({
              num: "14.1",
              title: "Tractor Population (Thousands)",
              subtitle: "Total Operational Farm Tractors",
              unit: "k",
              prefix: "xiv_trac",
              rows: levRows,
              yearsConst: "AGRICULTURE_YEARS"
            })}

            ${makeTableBlock({
              num: "14.2",
              title: "Diesel Demand for Tractors (ktoe)",
              subtitle: "Annual Fuel Consumption",
              unit: "ktoe",
              prefix: "xiv_dsl",
              rows: levRows,
              yearsConst: "AGRICULTURE_YEARS"
            })}

            ${makeTableBlock({
              num: "14.3",
              title: "Electric & Solar Pump Penetration (%)",
              subtitle: "Agricultural Irrigation Mechanization",
              unit: "%",
              prefix: "xiv_pump",
              rows: levRows,
              yearsConst: "AGRICULTURE_YEARS"
            })}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-4 z-10">
        <div className="flex items-center gap-2">
          <button type="button" onClick={handleResetToExcel} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition">
            <FiRotateCcw className="text-sm" />
            <span>Reset to Excel XIV Defaults</span>
          </button>
          <button type="button" onClick={handleClearAll} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition">
            <span>Clear Inputs</span>
          </button>
        </div>
        <button type="button" onClick={handleSave} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 active:scale-[0.99] transition">
          <FiSave className="text-base" />
          <span>Save Sheet XIV Data</span>
        </button>
      </div>
    </div>
  );
};

export default AgricultureUpdateForm;
`);

// 9. ReservesUpdateForm (Sheet XV)
fs.writeFileSync('src/pages/data/ReservesUpdateForm.jsx', `import { useState } from "react";
import {
  FiLayers,
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiSliders
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  RESERVES_YEARS,
  RESERVES_TRAJECTORIES,
  INITIAL_RESERVES_VALUES
} from "./reservesDataConfig";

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

const ReservesUpdateForm = () => {
  const [formData, setFormData] = useState(INITIAL_RESERVES_VALUES);
  const [cardOpen, setCardOpen] = useState(true);

  const handleInputChange = (k, v) => setFormData((p) => ({ ...p, [k]: v }));
  const getValue = (k) => formData[k] ?? "";

  const handleResetToExcel = () => {
    setFormData(INITIAL_RESERVES_VALUES);
    toast("info", "Reset Complete", "All values restored to Excel Sheet XV defaults.");
  };

  const handleClearAll = () => {
    setFormData({});
    toast("warning", "Inputs Cleared", "All Sheet XV input fields have been cleared.");
  };

  const handleSave = () => {
    toast("success", "Sheet XV Saved", "Domestic reserves projection values saved successfully.");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all duration-200">
        <div onClick={() => setCardOpen(!cardOpen)} className="flex items-center justify-between cursor-pointer select-none group">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiLayers className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-teal-600 transition">
                  Domestic Energy Reserves: Gas, Coal &amp; Oil Supply
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
                  Excel Sheet XV
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Domestic fossil fuel resource availability, mineability &amp; indigenous production</p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-in fade-in duration-150">
            ${makeTableBlock({
              num: "15.1",
              title: "Domestic Natural Gas Supply (BCM)",
              subtitle: "ONGC, OIL & Private Fields Production",
              unit: "BCM",
              prefix: "xv_gas",
              rows: levRows,
              yearsConst: "RESERVES_YEARS"
            })}

            ${makeTableBlock({
              num: "15.2",
              title: "Mineability of Coal & Lignite Reserves (Ratio)",
              subtitle: "Extractable Share of Proven Reserves",
              unit: "Ratio",
              prefix: "xv_coal_mine",
              rows: levRows,
              yearsConst: "RESERVES_YEARS"
            })}

            ${makeTableBlock({
              num: "15.3",
              title: "Domestic Oil Production in State (Million Tonnes)",
              subtitle: "Crude Petroleum Output",
              unit: "MT",
              prefix: "xv_oil",
              rows: levRows,
              yearsConst: "RESERVES_YEARS"
            })}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-4 z-10">
        <div className="flex items-center gap-2">
          <button type="button" onClick={handleResetToExcel} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition">
            <FiRotateCcw className="text-sm" />
            <span>Reset to Excel XV Defaults</span>
          </button>
          <button type="button" onClick={handleClearAll} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition">
            <span>Clear Inputs</span>
          </button>
        </div>
        <button type="button" onClick={handleSave} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 active:scale-[0.99] transition">
          <FiSave className="text-base" />
          <span>Save Sheet XV Data</span>
        </button>
      </div>
    </div>
  );
};

export default ReservesUpdateForm;
`);

// 10. TelecomUpdateForm (Sheet XVI)
fs.writeFileSync('src/pages/data/TelecomUpdateForm.jsx', `import { useState } from "react";
import {
  FiSun,
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiSliders
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  TELECOM_YEARS,
  TELECOM_TRAJECTORIES,
  INITIAL_TELECOM_VALUES
} from "./telecomDataConfig";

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

const TelecomUpdateForm = () => {
  const [formData, setFormData] = useState(INITIAL_TELECOM_VALUES);
  const [cardOpen, setCardOpen] = useState(true);

  const handleInputChange = (k, v) => setFormData((p) => ({ ...p, [k]: v }));
  const getValue = (k) => formData[k] ?? "";

  const handleResetToExcel = () => {
    setFormData(INITIAL_TELECOM_VALUES);
    toast("info", "Reset Complete", "All values restored to Excel Sheet XVI defaults.");
  };

  const handleClearAll = () => {
    setFormData({});
    toast("warning", "Inputs Cleared", "All Sheet XVI input fields have been cleared.");
  };

  const handleSave = () => {
    toast("success", "Sheet XVI Saved", "Telecom clean energy projection values saved successfully.");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all duration-200">
        <div onClick={() => setCardOpen(!cardOpen)} className="flex items-center justify-between cursor-pointer select-none group">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiSun className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-violet-600 transition">
                  Telecom Infrastructure Clean Energy Solutions (%)
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-violet-50 text-violet-700 border border-violet-200">
                  Excel Sheet XVI
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Replacing diesel generators at rural &amp; semi-urban mobile telecom towers with renewables</p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-in fade-in duration-150">
            ${makeTableBlock({
              num: "16.1",
              title: "Towers Replaced by Rooftop Solar Solutions (%)",
              subtitle: "Solar PV + Battery Storage for Tower Power",
              unit: "%",
              prefix: "xvi_sol",
              rows: levRows,
              yearsConst: "TELECOM_YEARS"
            })}

            ${makeTableBlock({
              num: "16.2",
              title: "Towers Replaced by Small Wind Solutions (%)",
              subtitle: "Micro-wind Turbines for Tower Sites",
              unit: "%",
              prefix: "xvi_wind",
              rows: levRows,
              yearsConst: "TELECOM_YEARS"
            })}

            ${makeTableBlock({
              num: "16.3",
              title: "Towers Replaced by Bioenergy Solutions (%)",
              subtitle: "Biomass Gasifiers & Biodiesel",
              unit: "%",
              prefix: "xvi_bio",
              rows: levRows,
              yearsConst: "TELECOM_YEARS"
            })}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-4 z-10">
        <div className="flex items-center gap-2">
          <button type="button" onClick={handleResetToExcel} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition">
            <FiRotateCcw className="text-sm" />
            <span>Reset to Excel XVI Defaults</span>
          </button>
          <button type="button" onClick={handleClearAll} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition">
            <span>Clear Inputs</span>
          </button>
        </div>
        <button type="button" onClick={handleSave} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 active:scale-[0.99] transition">
          <FiSave className="text-base" />
          <span>Save Sheet XVI Data</span>
        </button>
      </div>
    </div>
  );
};

export default TelecomUpdateForm;
`);

// 11. RefineryUpdateForm (Sheet XVII.a)
fs.writeFileSync('src/pages/data/RefineryUpdateForm.jsx', `import { useState } from "react";
import {
  FiDroplet,
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiSliders
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  REFINERY_YEARS,
  REFINERY_SCENARIOS,
  INITIAL_REFINERY_VALUES
} from "./refineryDataConfig";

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

const RefineryUpdateForm = () => {
  const [formData, setFormData] = useState(INITIAL_REFINERY_VALUES);
  const [cardOpen, setCardOpen] = useState(true);

  const handleInputChange = (k, v) => setFormData((p) => ({ ...p, [k]: v }));
  const getValue = (k) => formData[k] ?? "";

  const handleResetToExcel = () => {
    setFormData(INITIAL_REFINERY_VALUES);
    toast("info", "Reset Complete", "All values restored to Excel Sheet XVII.a defaults.");
  };

  const handleClearAll = () => {
    setFormData({});
    toast("warning", "Inputs Cleared", "All Sheet XVII.a input fields have been cleared.");
  };

  const handleSave = () => {
    toast("success", "Sheet XVII.a Saved", "Refinery capacity and fuel consumption values saved successfully.");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all duration-200">
        <div onClick={() => setCardOpen(!cardOpen)} className="flex items-center justify-between cursor-pointer select-none group">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiDroplet className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-sky-600 transition">
                  Refinery Output, Fuel Consumption &amp; Losses
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200">
                  Excel Sheet XVII.a
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Petroleum refining standard unit capacity, own-fuel burn and processing losses</p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-in fade-in duration-150">
            ${makeTableBlock({
              num: "17.a.1",
              title: "Standard Refinery Unit Capacity (MMTPA)",
              subtitle: "State Refinery Throughput Capacity",
              unit: "MMTPA",
              prefix: "xviia_cap",
              rows: scenRows,
              yearsConst: "REFINERY_YEARS"
            })}

            ${makeTableBlock({
              num: "17.a.2",
              title: "Refinery Fuel Consumption (% of Output)",
              subtitle: "Internal Energy Burn for Distillation/Cracking",
              unit: "%",
              prefix: "xviia_fuel",
              rows: scenRows,
              yearsConst: "REFINERY_YEARS"
            })}

            ${makeTableBlock({
              num: "17.a.3",
              title: "Refinery Hydrocarbon Losses (% of Throughput)",
              subtitle: "Evaporative & Process Flaring Losses",
              unit: "%",
              prefix: "xviia_loss",
              rows: scenRows,
              yearsConst: "REFINERY_YEARS"
            })}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-4 z-10">
        <div className="flex items-center gap-2">
          <button type="button" onClick={handleResetToExcel} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition">
            <FiRotateCcw className="text-sm" />
            <span>Reset to Excel XVII.a Defaults</span>
          </button>
          <button type="button" onClick={handleClearAll} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition">
            <span>Clear Inputs</span>
          </button>
        </div>
        <button type="button" onClick={handleSave} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 active:scale-[0.99] transition">
          <FiSave className="text-base" />
          <span>Save Sheet XVII.a Data</span>
        </button>
      </div>
    </div>
  );
};

export default RefineryUpdateForm;
`);

// 12. ImportsUpdateForm (Sheet XVII.b)
fs.writeFileSync('src/pages/data/ImportsUpdateForm.jsx', `import { useState } from "react";
import {
  FiTrendingUp,
  FiRotateCcw,
  FiSave,
  FiChevronDown,
  FiChevronUp,
  FiSliders
} from "react-icons/fi";
import Swal from "sweetalert2";
import {
  IMPORTS_YEARS,
  PRICE_SCENARIOS,
  INITIAL_IMPORTS_VALUES
} from "./importsDataConfig";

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

const ImportsUpdateForm = () => {
  const [formData, setFormData] = useState(INITIAL_IMPORTS_VALUES);
  const [cardOpen, setCardOpen] = useState(true);

  const handleInputChange = (k, v) => setFormData((p) => ({ ...p, [k]: v }));
  const getValue = (k) => formData[k] ?? "";

  const handleResetToExcel = () => {
    setFormData(INITIAL_IMPORTS_VALUES);
    toast("info", "Reset Complete", "All values restored to Excel Sheet XVII.b defaults.");
  };

  const handleClearAll = () => {
    setFormData({});
    toast("warning", "Inputs Cleared", "All Sheet XVII.b input fields have been cleared.");
  };

  const handleSave = () => {
    toast("success", "Sheet XVII.b Saved", "International fuel price forecast values saved successfully.");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 lg:p-6 transition-all duration-200">
        <div onClick={() => setCardOpen(!cardOpen)} className="flex items-center justify-between cursor-pointer select-none group">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 shadow-sm">
              <FiTrendingUp className="text-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900 group-hover:text-emerald-600 transition">
                  Energy Imports, Exports &amp; International Fuel Price Forecasts
                </h2>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Excel Sheet XVII.b
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Global benchmark prices for imported thermal coal, crude oil and natural gas (LNG)</p>
            </div>
          </div>
          <button type="button" className="text-gray-400 group-hover:text-gray-700 p-1">
            {cardOpen ? <FiChevronUp className="text-xl" /> : <FiChevronDown className="text-xl" />}
          </button>
        </div>

        {cardOpen && (
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-4 animate-in fade-in duration-150">
            ${makeTableBlock({
              num: "17.b.1",
              title: "Imported Coal Price ($/tonne)",
              subtitle: "World Bank Commodity Forecasts",
              unit: "$/t",
              prefix: "xviib_coal",
              rows: scenRows,
              yearsConst: "IMPORTS_YEARS"
            })}

            ${makeTableBlock({
              num: "17.b.2",
              title: "Crude Oil Price ($/barrel)",
              subtitle: "Brent Benchmark International Price",
              unit: "$/bbl",
              prefix: "xviib_oil",
              rows: scenRows,
              yearsConst: "IMPORTS_YEARS"
            })}

            ${makeTableBlock({
              num: "17.b.3",
              title: "Imported Natural Gas Price ($/MMBtu)",
              subtitle: "Japan Korea Marker (JKM) LNG Forecast",
              unit: "$/MMBtu",
              prefix: "xviib_gas",
              rows: scenRows,
              yearsConst: "IMPORTS_YEARS"
            })}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-4 z-10">
        <div className="flex items-center gap-2">
          <button type="button" onClick={handleResetToExcel} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition">
            <FiRotateCcw className="text-sm" />
            <span>Reset to Excel XVII.b Defaults</span>
          </button>
          <button type="button" onClick={handleClearAll} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition">
            <span>Clear Inputs</span>
          </button>
        </div>
        <button type="button" onClick={handleSave} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 active:scale-[0.99] transition">
          <FiSave className="text-base" />
          <span>Save Sheet XVII.b Data</span>
        </button>
      </div>
    </div>
  );
};

export default ImportsUpdateForm;
`);

console.log('All 12 forms regenerated cleanly!');
