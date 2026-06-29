import { motion } from "framer-motion";
import {
  Siren,
  UserCog,
  Wrench,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";

const timeline = [
  {
    time: "10:42 AM",
    title: "Critical Alert Generated",
    description: "High temperature detected in FCCU Reactor.",
    icon: <Siren size={20} />,
    color: "red",
  },
  {
    time: "10:44 AM",
    title: "Engineer Assigned",
    description: "Rajesh Kumar assigned to incident.",
    icon: <UserCog size={20} />,
    color: "cyan",
  },
  {
    time: "10:48 AM",
    title: "Maintenance Started",
    description: "Emergency cooling procedure initiated.",
    icon: <Wrench size={20} />,
    color: "amber",
  },
  {
    time: "10:57 AM",
    title: "Equipment Restarted",
    description: "Temperature stabilized within limits.",
    icon: <RotateCcw size={20} />,
    color: "blue",
  },
  {
    time: "11:05 AM",
    title: "Incident Closed",
    description: "Operations restored successfully.",
    icon: <CheckCircle2 size={20} />,
    color: "emerald",
  },
];

function getColor(color: string) {
  switch (color) {
    case "red":
      return "bg-red-500/15 text-red-400";

    case "cyan":
      return "bg-cyan-500/15 text-cyan-400";

    case "amber":
      return "bg-amber-500/15 text-amber-400";

    case "blue":
      return "bg-blue-500/15 text-blue-400";

    default:
      return "bg-emerald-500/15 text-emerald-400";
  }
}

function EmergencyTimeline() {
  return (
    <div className="bg-[#1F232A] border border-[#2A2F38] rounded-3xl p-7 shadow-2xl">

      <div className="relative">

        {timeline.map((step, index) => (

          <motion.div
            key={index}
            initial={{
              opacity: 0,
              x: -25,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              delay: index * 0.12,
            }}
            whileHover={{
              x: 6,
            }}
            className="flex gap-5 relative pb-10 last:pb-0"
          >

            {index !== timeline.length - 1 && (
              <div className="absolute left-[23px] top-12 w-[2px] h-full bg-[#313643]" />
            )}

            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg ${getColor(
                step.color
              )}`}
            >
              {step.icon}
            </div>

            <div className="flex-1 rounded-2xl border border-[#313643] bg-[#262B35] p-5 transition-all duration-300 hover:bg-[#2B313C]">

              <div className="flex justify-between items-center">

                <h3 className="text-white font-semibold text-lg">
                  {step.title}
                </h3>

                <span className="text-zinc-400 text-sm font-medium">
                  {step.time}
                </span>

              </div>

              <p className="text-zinc-400 mt-2 leading-relaxed">
                {step.description}
              </p>

            </div>

          </motion.div>

        ))}

      </div>

    </div>
  );
}

export default EmergencyTimeline;