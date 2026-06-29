import type { Report } from "../../types/report";

type Props = {
reports: Report[];
onView: (report: Report) => void;
};

function ReportHistoryTable({
reports,
onView,
}: Props) {
const getStatusColor = (
status: string
) => {
switch (status) {
case "Approved":
return "bg-emerald-500/20 text-emerald-300";


  case "Pending":
    return "bg-orange-500/20 text-orange-300";

  case "Rejected":
    return "bg-red-500/20 text-red-300";

  default:
    return "bg-slate-500/20 text-slate-300";
}

};

return ( <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">


  <div className="overflow-x-auto">

    <table className="w-full">

      <thead className="bg-slate-800">

        <tr>

          <th className="text-left p-4 text-slate-300">
            Report ID
          </th>

          <th className="text-left p-4 text-slate-300">
            Title
          </th>

          <th className="text-left p-4 text-slate-300">
            Equipment
          </th>

          <th className="text-left p-4 text-slate-300">
            Type
          </th>

          <th className="text-left p-4 text-slate-300">
            Inspector
          </th>

          <th className="text-left p-4 text-slate-300">
            Status
          </th>

          <th className="text-left p-4 text-slate-300">
            Date
          </th>

          <th className="text-left p-4 text-slate-300">
            Action
          </th>

        </tr>

      </thead>

      <tbody>

        {reports.map((report) => (
          <tr
            key={report.id}
            className="border-t border-slate-800 hover:bg-slate-800/40 transition"
          >

            <td className="p-4 text-cyan-300">
              {report.id}
            </td>

            <td className="p-4 text-white">
              {report.title}
            </td>

            <td className="p-4 text-slate-300">
              {report.equipment}
            </td>

            <td className="p-4 text-slate-300">
              {report.type}
            </td>

            <td className="p-4 text-slate-300">
              {report.inspector}
            </td>

            <td className="p-4">

              <span
                className={`px-3 py-1 rounded-full text-sm ${getStatusColor(
                  report.status
                )}`}
              >
                {report.status}
              </span>

            </td>

            <td className="p-4 text-slate-300">
              {report.date}
            </td>

            <td className="p-4">

              <button
                onClick={() =>
                  onView(report)
                }
                className="bg-cyan-600 hover:bg-cyan-500 px-4 py-2 rounded-lg text-sm text-white"
              >
                View
              </button>

            </td>

          </tr>
        ))}

        {reports.length === 0 && (
          <tr>

            <td
              colSpan={8}
              className="text-center p-10 text-slate-500"
            >
              No reports available
            </td>

          </tr>
        )}

      </tbody>

    </table>

  </div>

</div>


);
}

export default ReportHistoryTable;
