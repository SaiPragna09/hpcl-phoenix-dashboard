
import { motion } from "framer-motion";

import { useProduction } from "../../context/ProductionContext";

import { dailyHeatmapData } from "../../data/dailyHeatmapData";
import { weeklyHeatmapData } from "../../data/weeklyHeatmapData";
import { monthlyHeatmapData } from "../../data/monthlyHeatmapData";

const rows = ["CDU", "VDU", "FCCU", "DHDT", "CCR", "HCU"];

const cols = [
  "00-04",
  "04-08",
  "08-12",
  "12-16",
  "16-20",
  "20-24",
];

function getColor(value: number) {
  if (value >= 95) {
    return "bg-emerald-500";
  }

  if (value >= 90) {
    return "bg-cyan-500";
  }

  if (value >= 80) {
    return "bg-amber-500";
  }

  return "bg-red-500";
}

function ProductionHeatmap() {

  const { selectedPeriod } = useProduction();

  const data =
    selectedPeriod === "daily"
      ? dailyHeatmapData
      : selectedPeriod === "weekly"
      ? weeklyHeatmapData
      : monthlyHeatmapData;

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
        Production Heatmap
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full border-separate border-spacing-3">

          <thead>
            <tr>

              <th></th>

              {cols.map((col) => (
                <th
                  key={col}
                  className="text-slate-300 text-sm font-medium"
                >
                  {col}
                </th>
              ))}

            </tr>
          </thead>

          <tbody>

            {rows.map((row, i) => (
              <tr key={row}>

                <td className="text-white font-semibold">
                  {row}
                </td>

                {data[i].map((value, j) => (

                  <td key={`${selectedPeriod}-${i}-${j}`}>

                    <motion.div
                      initial={{
                        opacity: 0,
                        scale: 0.8,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                      }}
                      transition={{
                        duration: 0.4,
                        delay: j * 0.05,
                      }}
                      className={`
                      ${getColor(value)}
                      rounded-2xl
                      text-center
                      py-3
                      text-white
                      font-semibold
                      shadow-lg
                      hover:scale-110
                      transition-all duration-300
                      `}
                    >
                      {value}%
                    </motion.div>

                  </td>

                ))}

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default ProductionHeatmap;
