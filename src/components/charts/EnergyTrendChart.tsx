import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  { day: "Mon", energy: 22 },
  { day: "Tue", energy: 24 },
  { day: "Wed", energy: 25 },
  { day: "Thu", energy: 23 },
  { day: "Fri", energy: 27 },
  { day: "Sat", energy: 24 },
  { day: "Sun", energy: 26 },
];

function EnergyTrendChart() {
  return (
    <div className="bg-[#353C48] rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-xl">
      <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-4 sm:mb-6 lg:mb-8">
        Energy Trend
      </h2>

      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data}>
          <CartesianGrid stroke="#4B5563" />
          <XAxis dataKey="day" stroke="#D1D5DB" tick={{ fontSize: 11 }} />
          <YAxis stroke="#D1D5DB" tick={{ fontSize: 11 }} />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="energy"
            stroke="#06B6D4"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default EnergyTrendChart;