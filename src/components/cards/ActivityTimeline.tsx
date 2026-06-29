import { motion } from "framer-motion";
import {
  Activity,
  Wrench,
  Factory,
  ShieldCheck,
  Zap,
} from "lucide-react";

const activities = [
  {
    time: "10:42 AM",
    title: "Pump A-101 Started",
    icon: <Activity size={18} />,
    color: "text-cyan-400",
  },
  {
    time: "10:15 AM",
    title: "Steam Valve Opened",
    icon: <Zap size={18} />,
    color: "text-orange-400",
  },
  {
    time: "09:55 AM",
    title: "Routine Maintenance Completed",
    icon: <Wrench size={18} />,
    color: "text-emerald-400",
  },
  {
    time: "09:20 AM",
    title: "FCCU Production Increased",
    icon: <Factory size={18} />,
    color: "text-violet-400",
  },
  {
    time: "08:45 AM",
    title: "Safety Inspection Passed",
    icon: <ShieldCheck size={18} />,
    color: "text-green-400",
  },
];

function ActivityTimeline() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="
      bg-[#353C48]
      border border-white/5
      rounded-3xl
      p-8
      shadow-xl
      h-full
      "
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">
          Activity Timeline
        </h2>

        <p className="text-sm text-gray-400 mt-1">
          Latest refinery events
        </p>
      </div>

      <div className="space-y-7">
        {activities.map((item, index) => (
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
              ${item.color}
              `}
            >
              {item.icon}
            </div>

            <div>
              <p className="text-white font-medium">
                {item.title}
              </p>

              <p className="text-sm text-gray-400 mt-1">
                {item.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default ActivityTimeline;