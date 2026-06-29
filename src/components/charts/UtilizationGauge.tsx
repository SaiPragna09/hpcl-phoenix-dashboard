import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    name: "Utilization",
    value: 95.8,
    fill: "#F97316",
  },
];

function UtilizationGauge() {
  return (
    <div
      className="
      bg-[#353C48]
      border border-white/5
      rounded-3xl
      p-8
      shadow-xl
      h-[400px]
    "
    >
      <div className="mb-6">

        <h2 className="text-2xl font-bold text-white">
          Utilization
        </h2>

        <p className="text-sm text-gray-400 mt-1">
          Overall refinery utilization
        </p>

      </div>

      <div className="h-[220px]">

        <ResponsiveContainer width="100%" height="100%">

          <RadialBarChart
            innerRadius="70%"
            outerRadius="100%"
            data={data}
            startAngle={90}
            endAngle={-270}
          >
            <RadialBar
              dataKey="value"
              cornerRadius={15}
            />
          </RadialBarChart>

        </ResponsiveContainer>

      </div>

      <div className="text-center">

        <h1 className="text-5xl font-bold text-white">
          95.8%
        </h1>

        <p className="text-gray-400 mt-2">
          Overall Utilization
        </p>

      </div>

    </div>
  );
}

export default UtilizationGauge;