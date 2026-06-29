import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
  LabelList,
} from "recharts";

const data = [
  { department: "CDU", output: 85 },
  { department: "VDU", output: 70 },
  { department: "FCCU", output: 95 },
  { department: "Utilities", output: 60 },
  { department: "Blending", output: 80 },
];

const COLORS = [
  "#22D3EE",
  "#818CF8",
  "#FB923C",
  "#10B981",
  "#F59E0B",
];

function DepartmentBarChart() {
  return (
    <div
      className="
      bg-[#353C48]
      border border-white/5
      rounded-3xl
      p-8
      shadow-xl
      overflow-hidden
    "
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-8">

        <div>
          <h2 className="text-2xl font-bold text-white">
            Department Output
          </h2>

          <p className="text-sm text-gray-400 mt-1">
            Output efficiency by refinery unit
          </p>
        </div>

        <div
          className="
          px-4
          py-2
          rounded-xl
          bg-cyan-500/10
          text-cyan-400
          text-sm
          font-medium
        "
        >
          5 Units
        </div>

      </div>

      {/* Chart */}
      <div className="h-[350px]">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart data={data}>

            <CartesianGrid
              stroke="rgba(255,255,255,0.05)"
              vertical={false}
            />

            <XAxis
              dataKey="department"
              stroke="#9CA3AF"
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              stroke="#9CA3AF"
              tickLine={false}
              axisLine={false}
            />

            <Tooltip
              cursor={{
                fill: "rgba(255,255,255,0.03)",
              }}
              contentStyle={{
                backgroundColor: "#2B313C",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "18px",
                color: "white",
              }}
            />

            <Bar
              dataKey="output"
              radius={[12, 12, 0, 0]}
              animationDuration={1600}
            >
              <LabelList
                dataKey="output"
                position="top"
                fill="#D1D5DB"
                fontSize={12}
              />

              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index]}
                />
              ))}
            </Bar>

          </BarChart>

        </ResponsiveContainer>

      </div>
    </div>
  );
}

export default DepartmentBarChart;