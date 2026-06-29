// import { useEffect, useState } from "react";
import { useState } from "react";

import MainLayout from "../components/layout/MainLayout";

import ReportsKPICards from "../components/cards/ReportsKPICards";
import ReportCreationForm from "../components/cards/ReportCreationForm";

import ReportHistoryTable from "../components/tables/ReportHistoryTable";
import ActivityTimeline from "../components/cards/ActivityTimeline";

import type { Report } from "../types/report";

function Reports() {
const [reports, setReports] = useState<Report[]>([
{
id: "REP-001",
title: "Pump Inspection",
equipment: "Pump P-101",
unit: "CDU",
inspector: "Ramesh",
type: "Inspection",
date: "2026-06-24",
observations: "Elevated vibration levels detected.",
rootCause: "Bearing wear.",
recommendations: "Replace bearing assembly.",
files: [],
status: "Approved",
},
{
id: "REP-002",
title: "Compressor Maintenance",
equipment: "Compressor C-201",
unit: "FCCU",
inspector: "Suresh",
type: "Maintenance",
date: "2026-06-22",
observations: "Routine maintenance completed.",
rootCause: "Scheduled maintenance.",
recommendations: "Continue monitoring.",
files: [],
status: "Pending",
},
]);

const [selectedReport, setSelectedReport] =
useState<Report | null>(null);

const [successMessage, setSuccessMessage] =
useState("");

const addReport = (report: Report) => {
setReports((prev) => [report, ...prev]);


setSuccessMessage(
  "Report submitted successfully!"
);

setTimeout(() => {
  setSuccessMessage("");
}, 3000);


};

return ( <MainLayout>

  {/* Header */}
  <div className="mb-6 sm:mb-10">

    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
      Reports Management
    </h1>

    <p className="text-gray-400 mt-1 sm:mt-2 text-sm sm:text-base">
      Create, manage and track refinery
      inspection reports
    </p>

  </div>

  {/* Success Message */}
  {successMessage && (
    <div className="mb-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-300">
      {successMessage}
    </div>
  )}

  {/* KPI Cards */}
  <ReportsKPICards />

  {/* Report Form */}
  <div className="mt-8 sm:mt-14">

    <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-cyan-100 mb-4 sm:mb-6">
      Create Inspection Report
    </h2>

    <ReportCreationForm
      onSubmit={addReport}
    />

  </div>

  {/* Report History */}
  <div className="mt-8 sm:mt-14">

    <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-cyan-100 mb-4 sm:mb-6">
      Report History
    </h2>

    <ReportHistoryTable
      reports={reports}
      onView={(report) =>
        setSelectedReport(report)
      }
    />

  </div>

  {/* Activity Timeline */}
  <div className="mt-8 sm:mt-14 mb-6 sm:mb-10">

    <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-violet-100 mb-4 sm:mb-6">
      Recent Report Activity
    </h2>

    <ActivityTimeline />

  </div>

{/* View Modal */}
{selectedReport && (
  <div
    className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    onClick={() => setSelectedReport(null)}
  >
    <div
      className="bg-slate-900 border border-slate-700 rounded-2xl p-4 sm:p-8 w-[700px] max-w-full max-h-[90vh] overflow-y-auto shadow-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold text-white">
          {selectedReport.title}
        </h2>

        <button
          onClick={() => setSelectedReport(null)}
          className="w-10 h-10 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          ✕
        </button>

      </div>

      <div className="space-y-4 text-slate-300">

        <p>
          <strong>Equipment:</strong>{" "}
          {selectedReport.equipment}
        </p>

        <p>
          <strong>Unit:</strong>{" "}
          {selectedReport.unit}
        </p>

        <p>
          <strong>Inspector:</strong>{" "}
          {selectedReport.inspector}
        </p>

        <p>
          <strong>Type:</strong>{" "}
          {selectedReport.type}
        </p>

        <p>
          <strong>Date:</strong>{" "}
          {selectedReport.date}
        </p>

        <p>
          <strong>Observations:</strong>{" "}
          {selectedReport.observations}
        </p>

        <p>
          <strong>Root Cause:</strong>{" "}
          {selectedReport.rootCause}
        </p>

        <p>
          <strong>Recommendations:</strong>{" "}
          {selectedReport.recommendations}
        </p>

        {selectedReport.files.length > 0 && (
          <div>
            <strong>Attachments:</strong>

            <ul className="mt-2 list-disc list-inside">
              {selectedReport.files.map((file, index) => (
                <li key={index}>
                  {file}
                </li>
              ))}
            </ul>
          </div>
        )}

      </div>
    </div>
  </div>
)}

</MainLayout>


);
}

export default Reports;
