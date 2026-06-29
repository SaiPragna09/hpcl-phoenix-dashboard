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
    <div className="bg-[#353C48] rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-xl">
      <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-4 sm:mb-6 lg:mb-8">
        Energy Cost Analysis
      </h2>

      <ResponsiveContainer width="100%" height={220}>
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