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
      rounded-3xl
      p-8
      shadow-xl"
    >
      <h2 className="text-2xl font-bold text-white mb-8">
        Temperature Trend
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={data}>

          <CartesianGrid stroke="#4B5563" />

          <XAxis
            dataKey="day"
            stroke="#D1D5DB"
          />

          <YAxis stroke="#D1D5DB" />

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