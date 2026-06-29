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
    <div className="bg-[#353C48] rounded-3xl p-8 shadow-xl">
      <h2 className="text-2xl font-bold text-white mb-8">
        Energy Trend
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data}>
          <CartesianGrid stroke="#4B5563" />
          <XAxis dataKey="day" stroke="#D1D5DB" />
          <YAxis stroke="#D1D5DB" />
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