import { motion } from "framer-motion";

import { useProduction } from "../../context/ProductionContext";

import { dailyEventsData } from "../../data/dailyEventsData";
import { weeklyEventsData } from "../../data/weeklyEventsData";
import { monthlyEventsData } from "../../data/monthlyEventsData";

function getBorderColor(type: string) {
  switch (type) {
    case "success":
      return "border-emerald-500";

    case "warning":
      return "border-yellow-500";

    case "critical":
      return "border-red-500";

    default:
      return "border-cyan-500";
  }
}

function getDotColor(type: string) {
  switch (type) {
    case "success":
      return "bg-emerald-400";

    case "warning":
      return "bg-yellow-400";

    case "critical":
      return "bg-red-500";

    default:
      return "bg-cyan-400";
  }
}

function RealTimeEventFeed() {

  const { selectedPeriod } = useProduction();

  const events =
    selectedPeriod === "daily"
      ? dailyEventsData
      : selectedPeriod === "weekly"
      ? weeklyEventsData
      : monthlyEventsData;

  return (
    <div
      className="
      bg-gradient-to-br
      from-[#372C4F]
      to-[#2A223D]
      border border-violet-700/30
      rounded-3xl
      p-8
      shadow-2xl"
    >

      <h2 className="text-2xl font-bold text-violet-100 mb-8">
        Real-Time Event Feed
      </h2>

      <div className="space-y-5">

        {events.map((event, index) => (

          <motion.div
            key={`${selectedPeriod}-${index}`}
            initial={{
              opacity: 0,
              x: -20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.15,
            }}
            whileHover={{
              scale: 1.02,
            }}
            className={`
            bg-[#221B33]/40
            border-l-4
            ${getBorderColor(event.type)}
            rounded-2xl
            p-5
            hover:bg-[#221B33]/60
            transition-all duration-300
            `}
          >

            <div className="flex items-center gap-3 mb-3">

              <div
                className={`
                w-3
                h-3
                rounded-full
                ${getDotColor(event.type)}
                `}
              />

              <span className="text-violet-100 font-semibold">
                {event.time}
              </span>

            </div>

            <p className="text-slate-200">
              {event.message}
            </p>

          </motion.div>

        ))}

      </div>

    </div>
  );
}

export default RealTimeEventFeed;