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
      rounded-2xl sm:rounded-3xl
      p-4 sm:p-6 lg:p-8
      shadow-xl
      h-auto sm:h-[320px]
    "
    >
      {/* Header */}
      <div className="mb-3 sm:mb-6">
        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white">
          Efficiency
        </h2>

        <p className="text-xs sm:text-sm text-gray-400 mt-0.5 sm:mt-1">
          Refinery efficiency index
        </p>
      </div>

      <div className="h-[180px] sm:h-[220px] relative">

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
          mt-6 sm:mt-8
        "
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            94.6%
          </h1>

          <p className="text-gray-400 mt-1 sm:mt-2 text-xs sm:text-sm">
            Overall Performance
          </p>
        </div>

      </div>

    </div>
  );
}

export default EfficiencyGauge;