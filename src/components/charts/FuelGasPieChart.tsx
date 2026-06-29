import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Fuel Gas", value: 42 },
  { name: "Steam", value: 33 },
  { name: "Electricity", value: 25 },
];

const COLORS = [
  "#06B6D4",
  "#F59E0B",
  "#A855F7",
];

function FuelGasPieChart() {
  return (
    <div className="bg-[#353C48] rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-xl">
      <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-4 sm:mb-6 lg:mb-8">
        Energy Distribution
      </h2>

      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            outerRadius={110}
            label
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

export default FuelGasPieChart;