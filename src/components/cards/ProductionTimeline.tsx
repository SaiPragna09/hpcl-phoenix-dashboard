import { motion } from "framer-motion";
import {
  Factory,
  Wrench,
  Zap,
  Activity,
  ShieldCheck,
} from "lucide-react";

const events = [
  {
    time: "10:42 AM",
    title: "Crude Feed Increased",
    icon: <Factory size={18} />,
    color: "text-cyan-400",
  },
  {
    time: "10:10 AM",
    title: "FCCU Production Raised",
    icon: <Activity size={18} />,
    color: "text-orange-400",
  },
  {
    time: "09:55 AM",
    title: "Hydrocracker Optimization",
    icon: <Zap size={18} />,
    color: "text-violet-400",
  },
  {
    time: "09:20 AM",
    title: "Maintenance Completed",
    icon: <Wrench size={18} />,
    color: "text-emerald-400",
  },
  {
    time: "08:45 AM",
    title: "Inspection Passed",
    icon: <ShieldCheck size={18} />,
    color: "text-green-400",
  },
];

function ProductionTimeline() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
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
          Production Timeline
        </h2>

        <p className="text-sm text-gray-400 mt-1">
          Latest refinery events
        </p>

      </div>

      <div className="space-y-7">

        {events.map((event, index) => (
          <div
            key={index}
            className="flex items-start gap-4"
          >
            <div
              className={`
              w-10
              h-10
              rounded-xl
              bg-black/20
              flex
              items-center
              justify-center
              ${event.color}
              `}
            >
              {event.icon}
            </div>

            <div>

              <p className="text-white font-medium">
                {event.title}
              </p>

              <p className="text-sm text-gray-400 mt-1">
                {event.time}
              </p>

            </div>
          </div>
        ))}

      </div>
    </motion.div>
  );
}

export default ProductionTimeline;