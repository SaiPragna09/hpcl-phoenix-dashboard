import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { week: "Week 1", cost: 4.2 },
  { week: "Week 2", cost: 4.5 },
  { week: "Week 3", cost: 4.1 },
  { week: "Week 4", cost: 4.8 },
];

function EnergyCostChart() {
  return (
    <div className="bg-[#353C48] rounded-3xl p-8 shadow-xl">
      <h2 className="text-2xl font-bold text-white mb-8">
        Energy Cost Analysis
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={data}>
          <XAxis dataKey="week" stroke="#D1D5DB" />
          <YAxis stroke="#D1D5DB" />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="cost"
            stroke="#10B981"
            fill="#10B981"
            fillOpacity={0.4}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default EnergyCostChart;