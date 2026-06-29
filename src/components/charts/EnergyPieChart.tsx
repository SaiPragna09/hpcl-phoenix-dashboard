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
      rounded-2xl sm:rounded-3xl
      p-4 sm:p-6 lg:p-8
      shadow-xl
      "
    >
      <div className="mb-4 sm:mb-6 lg:mb-8">

        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white">
          Energy Distribution
        </h2>

        <p className="text-xs sm:text-sm text-gray-400 mt-0.5 sm:mt-1">
          Energy source contribution
        </p>

      </div>

      <div className="space-y-4 sm:space-y-6 lg:space-y-8">

        {data.map((item, index) => (
          <div key={index}>

            <div className="flex justify-between mb-2 sm:mb-3">

              <div className="flex items-center gap-2 sm:gap-3">

                <div
                  className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full ${item.color}`}
                />

                <span className="text-gray-300 text-sm sm:text-base">
                  {item.source}
                </span>

              </div>

              <span className="text-white font-semibold text-sm sm:text-base">
                {item.value}%
              </span>

            </div>

            <div className="h-2 sm:h-3 bg-black/20 rounded-full overflow-hidden">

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
        mt-6 sm:mt-8 lg:mt-10
        pt-4 sm:pt-6
        border-t border-white/5
      "
      >
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
          24 MW
        </h1>

        <p className="text-gray-400 mt-1 sm:mt-2 text-xs sm:text-sm">
          Total Energy Consumption
        </p>

      </div>

    </div>
  );
}

export default EnergyPieChart;