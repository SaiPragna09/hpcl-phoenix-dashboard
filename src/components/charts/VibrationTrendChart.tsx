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
  { day: "Mon", vibration: 2.1 },
  { day: "Tue", vibration: 2.4 },
  { day: "Wed", vibration: 2.2 },
  { day: "Thu", vibration: 2.8 },
  { day: "Fri", vibration: 2.3 },
  { day: "Sat", vibration: 2.0 },
  { day: "Sun", vibration: 1.9 },
];

function VibrationTrendChart() {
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
        Vibration Trend
      </h2>

      <ResponsiveContainer width="100%" height={220}>

        <LineChart data={data}>

          <CartesianGrid stroke="#4B5563" />

          <XAxis
            dataKey="day"
            stroke="#D1D5DB"
            tick={{ fontSize: 11 }}
          />

          <YAxis stroke="#D1D5DB" tick={{ fontSize: 11 }} />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="vibration"
            stroke="#A855F7"
            strokeWidth={3}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
}

export default VibrationTrendChart;