import {
ResponsiveContainer,
LineChart,
Line,
XAxis,
YAxis,
Tooltip,
PieChart,
Pie,
Cell,
BarChart,
Bar,
} from "recharts";

const monthlyReports = [
{ month: "Jan", reports: 18 },
{ month: "Feb", reports: 22 },
{ month: "Mar", reports: 26 },
{ month: "Apr", reports: 24 },
{ month: "May", reports: 31 },
{ month: "Jun", reports: 36 },
];

const reportTypes = [
{ name: "Inspection", value: 45 },
{ name: "Maintenance", value: 30 },
{ name: "Safety", value: 15 },
{ name: "Shutdown", value: 10 },
];

const approvalStatus = [
{ status: "Approved", value: 94 },
{ status: "Pending", value: 18 },
{ status: "Rejected", value: 5 },
];

const COLORS = [
"#06B6D4",
"#10B981",
"#F59E0B",
"#EF4444",
];

function ReportsAnalyticsChart() {
return ( <div className="grid lg:grid-cols-3 gap-6">

  {/* Monthly Reports */}
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">

    <h3 className="text-lg font-semibold text-cyan-100 mb-4">
      Monthly Reports
    </h3>

    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={monthlyReports}>
          <XAxis dataKey="month" stroke="#94A3B8" />
          <YAxis stroke="#94A3B8" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="reports"
            stroke="#06B6D4"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>

  </div>

  {/* Reports By Type */}
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">

    <h3 className="text-lg font-semibold text-cyan-100 mb-4">
      Reports By Type
    </h3>

    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={reportTypes}
            dataKey="value"
            outerRadius={90}
          >
            {reportTypes.map((_, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>

  </div>

  {/* Approval Status */}
  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">

    <h3 className="text-lg font-semibold text-cyan-100 mb-4">
      Approval Status
    </h3>

    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={approvalStatus}>
          <XAxis dataKey="status" stroke="#94A3B8" />
          <YAxis stroke="#94A3B8" />
          <Tooltip />
          <Bar
            dataKey="value"
            fill="#06B6D4"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>

  </div>

</div>

);
}

export default ReportsAnalyticsChart;
