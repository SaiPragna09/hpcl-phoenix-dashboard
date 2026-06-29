import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    unit: "CDU",
    value: 120,
  },
  {
    unit: "VDU",
    value: 105,
  },
  {
    unit: "FCCU",
    value: 140,
  },
  {
    unit: "DHDT",
    value: 95,
  },
  {
    unit: "Utilities",
    value: 88,
  },
];

function ProductionUnitBarChart() {
  return (
    <div
      className="
      bg-[#353C48]
      rounded-3xl
      border border-white/5
      p-8
      shadow-xl
      h-[400px]
    "
    >
      <h2 className="text-2xl font-bold text-white mb-2">
        Unit Output
      </h2>

      <p className="text-gray-400 mb-8">
        Production by refinery unit
      </p>

      <ResponsiveContainer
        width="100%"
        height="80%"
      >
        <BarChart data={data}>
          <XAxis dataKey="unit" stroke="#94A3B8" />

          <YAxis stroke="#94A3B8" />

          <Tooltip />

          <Bar
            dataKey="value"
            fill="#F97316"
            radius={[10, 10, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ProductionUnitBarChart;