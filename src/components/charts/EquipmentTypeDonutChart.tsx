import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Pumps", value: 40 },
  { name: "Compressors", value: 25 },
  { name: "Turbines", value: 15 },
  { name: "Boilers", value: 10 },
  { name: "Heat Exchangers", value: 10 },
];

const COLORS = [
  "#06B6D4",
  "#8B5CF6",
  "#10B981",
  "#F59E0B",
  "#EF4444",
];

function EquipmentTypeDonutChart() {
  return (
    <div className="bg-[#353C48] border border-slate-600 rounded-3xl p-8 shadow-xl">
      <h2 className="text-2xl font-bold text-white mb-8">
        Equipment Distribution
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <PieChart>
          <Pie
            data={data}
            innerRadius={70}
            outerRadius={110}
            dataKey="value"
          >
            {data.map((_, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default EquipmentTypeDonutChart;