import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  { day: "Mon", temperature: 180 },
  { day: "Tue", temperature: 184 },
  { day: "Wed", temperature: 182 },
  { day: "Thu", temperature: 188 },
  { day: "Fri", temperature: 185 },
  { day: "Sat", temperature: 183 },
  { day: "Sun", temperature: 181 },
];

function TemperatureTrendChart() {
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
        Temperature Trend
      </h2>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data}>

          <CartesianGrid stroke="#4B5563" />

          <XAxis
            dataKey="day"
            stroke="#D1D5DB"
            tick={{ fontSize: 11 }}
          />

          <YAxis stroke="#D1D5DB" tick={{ fontSize: 11 }} />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="temperature"
            stroke="#06B6D4"
            fill="#06B6D4"
            fillOpacity={0.3}
          />

        </AreaChart>
      </ResponsiveContainer>

    </div>
  );
}

export default TemperatureTrendChart;