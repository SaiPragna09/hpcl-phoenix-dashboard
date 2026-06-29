import {
FileText,
Calendar,
Wrench,
AlertCircle,
} from "lucide-react";

function ReportPreviewCard() {
return ( <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

  <div className="flex items-center gap-3 mb-6">

    <FileText
      size={28}
      className="text-cyan-400"
    />

    <h2 className="text-2xl font-bold text-cyan-100">
      Report Preview
    </h2>

  </div>

  <div className="space-y-6">

    <div className="bg-slate-800 rounded-xl p-5">

      <h3 className="text-xl font-bold text-white">
        HPCL-PHOENIX
      </h3>

      <p className="text-slate-400 mt-1">
        Refinery Inspection Report
      </p>

    </div>

    <div className="grid grid-cols-2 gap-4">

      <div className="bg-slate-800 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <Wrench
            size={18}
            className="text-cyan-400"
          />
          <span className="text-slate-400 text-sm">
            Equipment
          </span>
        </div>

        <p className="text-white font-semibold">
          Pump P-101
        </p>
      </div>

      <div className="bg-slate-800 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <Calendar
            size={18}
            className="text-cyan-400"
          />
          <span className="text-slate-400 text-sm">
            Date
          </span>
        </div>

        <p className="text-white font-semibold">
          24-Jun-2026
        </p>
      </div>

    </div>

    <div className="bg-slate-800 rounded-xl p-4">

      <h4 className="text-cyan-100 font-semibold mb-3">
        Observations
      </h4>

      <p className="text-slate-300 text-sm leading-relaxed">
        Elevated vibration levels detected in
        Pump P-101. Bearing wear suspected
        during inspection.
      </p>

    </div>

    <div className="bg-slate-800 rounded-xl p-4">

      <h4 className="text-cyan-100 font-semibold mb-3">
        Root Cause
      </h4>

      <p className="text-slate-300 text-sm leading-relaxed">
        Bearing degradation due to prolonged
        operation beyond maintenance cycle.
      </p>

    </div>

    <div className="bg-slate-800 rounded-xl p-4">

      <h4 className="text-cyan-100 font-semibold mb-3">
        Recommendations
      </h4>

      <p className="text-slate-300 text-sm leading-relaxed">
        Replace bearing assembly and increase
        vibration monitoring frequency.
      </p>

    </div>

    <div className="bg-slate-800 rounded-xl p-4">

      <div className="flex items-center gap-2 mb-3">

        <AlertCircle
          size={18}
          className="text-orange-400"
        />

        <span className="text-white font-semibold">
          Priority
        </span>

      </div>

      <span className="px-3 py-1 rounded-full bg-red-500/20 text-red-300 text-sm">
        High Priority
      </span>

    </div>

  </div>

</div>


);
}

export default ReportPreviewCard;
