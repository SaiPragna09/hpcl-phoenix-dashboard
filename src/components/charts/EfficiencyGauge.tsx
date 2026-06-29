import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    name: "Efficiency",
    value: 94.6,
    fill: "#F97316",
  },
];

function EfficiencyGauge() {
  return (
    <div
      className="
      bg-[#353C48]
      border border-white/5
      rounded-3xl
      p-8
      shadow-xl
      h-[320px]
    "
    >
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">
          Efficiency
        </h2>

        <p className="text-sm text-gray-400 mt-1">
          Refinery efficiency index
        </p>
      </div>

      <div className="h-[220px] relative">

        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            data={data}
            innerRadius="70%"
            outerRadius="100%"
            startAngle={180}
            endAngle={0}
          >
            <RadialBar
              dataKey="value"
              cornerRadius={15}
            />
          </RadialBarChart>
        </ResponsiveContainer>

        {/* Center Value */}
        <div
          className="
          absolute
          inset-0
          flex
          flex-col
          items-center
          justify-center
          pointer-events-none
          mt-8
        "
        >
          <h1 className="text-5xl font-bold text-white">
            94.6%
          </h1>

          <p className="text-gray-400 mt-2">
            Overall Performance
          </p>
        </div>

      </div>

    </div>
  );
}

export default EfficiencyGauge;