import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { unit: "CDU", value: 95 },
  { unit: "VDU", value: 88 },
  { unit: "FCCU", value: 110 },
  { unit: "DHDT", value: 76 },
  { unit: "CCR", value: 84 },
  { unit: "HCU", value: 72 },
];

function SteamUnitBarChart() {
  return (
    <div className="bg-[#353C48] rounded-3xl p-8 shadow-xl">
      <h2 className="text-2xl font-bold text-white mb-8">
        Steam Consumption by Unit
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data}>
          <XAxis dataKey="unit" stroke="#D1D5DB" />
          <YAxis stroke="#D1D5DB" />
          <Tooltip />
          <Bar
            dataKey="value"
            fill="#A855F7"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SteamUnitBarChart;