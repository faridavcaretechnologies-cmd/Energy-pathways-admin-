import { useNavigate } from "react-router-dom";
import { FiInbox, FiArrowRight, FiInfo, FiCheckCircle } from "react-icons/fi";

const TemperatureUpdateForm = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Blank / No Input State Card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 lg:p-12 text-center transition-all">
        <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 text-slate-400 mx-auto flex items-center justify-center mb-4 shadow-xs">
          <FiInbox className="text-3xl text-slate-400" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold mb-3">
          <FiInfo className="text-xs text-slate-500" />
          <span>Excel Model Audit Notice</span>
        </div>

        <h2 className="text-xl lg:text-2xl font-bold text-gray-900 tracking-tight mb-2">
          Category IX: No Worksheet in Excel Model
        </h2>

        <p className="text-sm text-gray-500 max-w-xl mx-auto leading-relaxed mb-6">
          In the underlying Maharashtra Energy Pathways Excel model (<span className="font-mono text-gray-700 font-medium">MHSEC_copy.xlsx</span>), there is no input worksheet or trajectory module created for <span className="font-semibold text-gray-700">Category IX</span>. 
          The model transitions directly from <span className="font-semibold text-gray-700">Sheet VIII (Green Hydrogen)</span> to <span className="font-semibold text-gray-700">Sheet X (Buildings)</span>.
        </p>

        {/* Informational bullet points */}
        <div className="max-w-md mx-auto text-left bg-slate-50 border border-slate-200/80 rounded-xl p-4 mb-8 text-xs text-slate-600 space-y-2.5">
          <div className="flex items-start gap-2.5">
            <FiCheckCircle className="text-emerald-500 text-sm shrink-0 mt-0.5" />
            <span><strong className="text-slate-800">No User Inputs Required:</strong> There are no input parameters or trajectory selectors to configure for Sheet IX.</span>
          </div>
          <div className="flex items-start gap-2.5">
            <FiCheckCircle className="text-emerald-500 text-sm shrink-0 mt-0.5" />
            <span><strong className="text-slate-800">Direct Progression:</strong> Trajectory modules jump from VIII.a (Hydrogen) directly to X.a (Residential) &amp; X.b (Commercial).</span>
          </div>
          <div className="flex items-start gap-2.5">
            <FiCheckCircle className="text-emerald-500 text-sm shrink-0 mt-0.5" />
            <span><strong className="text-slate-800">Automatic Calculations:</strong> Any temperature sensitivity variations are derived directly inside internal electricity balancing formulas (B.10).</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/admin/data-update?sheet=VIII")}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition"
          >
            ← View Sheet VIII (Hydrogen)
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/data-update?sheet=X")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 active:scale-[0.99] transition"
          >
            <span>Proceed to Sheet X (Buildings)</span>
            <FiArrowRight className="text-sm" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TemperatureUpdateForm;
