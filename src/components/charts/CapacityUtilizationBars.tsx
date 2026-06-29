import { motion } from "framer-motion";

import { useProduction } from "../../context/ProductionContext";

import { dailyCapacityData } from "../../data/dailyCapacityData";
import { weeklyCapacityData } from "../../data/weeklyCapacityData";
import { monthlyCapacityData } from "../../data/monthlyCapacityData";

function CapacityUtilizationBars() {

  const { selectedPeriod } = useProduction();

  const units =
    selectedPeriod === "daily"
      ? dailyCapacityData
      : selectedPeriod === "weekly"
      ? weeklyCapacityData
      : monthlyCapacityData;

  return (
    <div
      className="
      bg-gradient-to-br
      from-[#111B4A]
      to-[#091235]
      border border-blue-900/40
      rounded-2xl sm:rounded-3xl
      p-4 sm:p-6 lg:p-8
      shadow-2xl"
    >

      <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-cyan-100 mb-4 sm:mb-6 lg:mb-8">
        Capacity Utilization
      </h2>

      <div className="space-y-4 sm:space-y-5 lg:space-y-7">

        {units.map((unit) => (

          <div key={unit.name}>

            <div className="flex justify-between mb-1.5 sm:mb-3">

              <span className="text-slate-200 font-medium text-sm sm:text-base">
                {unit.name}
              </span>

              <span className="text-cyan-100 font-semibold text-sm sm:text-base">
                {unit.value}%
              </span>

            </div>

            <div
              className="
              h-2 sm:h-3
              bg-[#050B22]/60
              rounded-full
              overflow-hidden"
            >

              <motion.div
                key={`${selectedPeriod}-${unit.name}`}
                initial={{ width: 0 }}
                animate={{ width: `${unit.value}%` }}
                transition={{
                  duration: 1.2,
                  ease: "easeOut",
                }}
                className={`
                h-full
                rounded-full
                bg-gradient-to-r
                ${unit.color}
                `}
              />

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default CapacityUtilizationBars;