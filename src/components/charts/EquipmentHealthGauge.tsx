import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    name: "Health",
    value: 91,
    fill: "#10B981",
  },
];

function EquipmentHealthGauge() {
  return (
    <div
      className="
      bg-[#353C48]
      border border-slate-600
      rounded-2xl sm:rounded-3xl
      p-4 sm:p-6 lg:p-8
      shadow-xl"
    >
      <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-4 sm:mb-6 lg:mb-8">
        Equipment Health
      </h2>

      <div className="h-[220px] sm:h-[280px] lg:h-[320px]">

        <ResponsiveContainer width="100%" height="100%">

          <RadialBarChart
            innerRadius="70%"
            outerRadius="100%"
            data={data}
            startAngle={180}
            endAngle={0}
          >

            <RadialBar
              dataKey="value"
              cornerRadius={10}
            />

            <text
              x="50%"
              y="55%"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#fff"
              fontSize="28"
              fontWeight="bold"
            >
              91%
            </text>

          </RadialBarChart>

        </ResponsiveContainer>

      </div>

      <div className="text-center mt-2">

        <p className="text-emerald-400 font-semibold text-sm sm:text-base">
          Healthy Equipment Fleet
        </p>

      </div>

    </div>
  );
}

export default EquipmentHealthGauge;