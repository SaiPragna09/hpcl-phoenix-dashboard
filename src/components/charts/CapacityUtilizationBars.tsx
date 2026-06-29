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
      rounded-3xl
      p-8
      shadow-2xl"
    >

      <h2 className="text-2xl font-bold text-cyan-100 mb-8">
        Capacity Utilization
      </h2>

      <div className="space-y-7">

        {units.map((unit) => (

          <div key={unit.name}>

            <div className="flex justify-between mb-3">

              <span className="text-slate-200 font-medium">
                {unit.name}
              </span>

              <span className="text-cyan-100 font-semibold">
                {unit.value}%
              </span>

            </div>

            <div
              className="
              h-3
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