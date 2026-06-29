import { motion } from "framer-motion";

const data = [
  {
    source: "Electricity",
    value: 40,
    color: "bg-cyan-400",
  },
  {
    source: "Steam",
    value: 35,
    color: "bg-orange-400",
  },
  {
    source: "Fuel Gas",
    value: 25,
    color: "bg-emerald-400",
  },
];

function EnergyPieChart() {
  return (
    <div
      className="
      bg-[#353C48]
      border border-white/5
      rounded-3xl
      p-8
      shadow-xl
      "
    >
      <div className="mb-8">

        <h2 className="text-2xl font-bold text-white">
          Energy Distribution
        </h2>

        <p className="text-sm text-gray-400 mt-1">
          Energy source contribution
        </p>

      </div>

      <div className="space-y-8">

        {data.map((item, index) => (
          <div key={index}>

            <div className="flex justify-between mb-3">

              <div className="flex items-center gap-3">

                <div
                  className={`w-3 h-3 rounded-full ${item.color}`}
                />

                <span className="text-gray-300">
                  {item.source}
                </span>

              </div>

              <span className="text-white font-semibold">
                {item.value}%
              </span>

            </div>

            <div className="h-3 bg-black/20 rounded-full overflow-hidden">

              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width: `${item.value}%`,
                }}
                transition={{
                  duration: 1.2,
                  delay: index * 0.2,
                }}
                className={`
                h-full
                rounded-full
                ${item.color}
                `}
              />

            </div>

          </div>
        ))}

      </div>

      {/* Total Consumption */}

      <div
        className="
        mt-10
        pt-6
        border-t border-white/5
      "
      >
        <h1 className="text-5xl font-bold text-white">
          24 MW
        </h1>

        <p className="text-gray-400 mt-2">
          Total Energy Consumption
        </p>

      </div>

    </div>
  );
}

export default EnergyPieChart;