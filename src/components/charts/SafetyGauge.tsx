import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    name: "Safety",
    value: 99.2,
    fill: "#10B981",
  },
];

function SafetyGauge() {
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
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">
          Safety Score
        </h2>

        <p className="text-sm text-gray-400 mt-1">
          Plant safety compliance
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
            99.2%
          </h1>

          <p className="text-gray-400 mt-2">
            Safety Compliance
          </p>
        </div>

      </div>

    </div>
  );
}

export default SafetyGauge;