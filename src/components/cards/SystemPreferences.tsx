import { motion } from "framer-motion";
import {
  SlidersHorizontal,
  RefreshCw,
  Globe,
  Clock3,
  TimerReset,
  Cpu,
  ChevronRight,
} from "lucide-react";

function SystemPreferences() {
  const preferences = [
    {
      icon: RefreshCw,
      title: "Auto Refresh",
      value: "Enabled",
      subtitle: "Every 5 Seconds",
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
    },
    {
      icon: TimerReset,
      title: "Refresh Interval",
      value: "5 Seconds",
      subtitle: "Real-time Monitoring",
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
    {
      icon: Globe,
      title: "Language",
      value: "English",
      subtitle: "Default System Language",
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      icon: Clock3,
      title: "Time Zone",
      value: "IST (UTC +05:30)",
      subtitle: "Visakhapatnam Refinery",
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="overflow-hidden rounded-3xl border border-[#313643] bg-[#1F232A] shadow-xl"
    >
      {/* Header */}
      <div className="relative border-b border-[#313643]">

        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-indigo-500/10" />

        <div className="relative flex items-center gap-4 p-6">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10">
            <SlidersHorizontal className="h-7 w-7 text-cyan-400" />
          </div>

          <div>

            <h2 className="text-xl font-semibold text-white">
              System Preferences
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Configure operational dashboard behaviour
            </p>

          </div>

        </div>

      </div>

      {/* Performance Banner */}

      <div className="p-6">

        <div className="mb-5 rounded-2xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 to-transparent p-5">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10">
                <Cpu className="h-6 w-6 text-cyan-400" />
              </div>

              <div>

                <p className="text-xs uppercase tracking-widest text-gray-400">
                  Dashboard Performance
                </p>

                <h3 className="mt-1 text-xl font-bold text-white">
                  Optimized
                </h3>

              </div>

            </div>

            <span className="rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-xs font-semibold text-green-400">
              Excellent
            </span>

          </div>

        </div>

        {/* Preference Items */}

        <div className="space-y-4">

          {preferences.map((item) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.title}
                whileHover={{ x: 3 }}
                className="flex items-center justify-between rounded-2xl border border-[#313643] bg-[#262B35] p-4 transition-all duration-300"
              >

                <div className="flex items-center gap-4">

                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.bg}`}
                  >
                    <Icon className={`h-5 w-5 ${item.color}`} />
                  </div>

                  <div>

                    <p className="text-xs uppercase tracking-wider text-gray-500">
                      {item.title}
                    </p>

                    <h3 className="mt-1 font-semibold text-white">
                      {item.value}
                    </h3>

                    <p className="text-xs text-gray-400">
                      {item.subtitle}
                    </p>

                  </div>

                </div>

                <ChevronRight className="h-5 w-5 text-gray-500 transition-all duration-300 group-hover:text-cyan-400" />

              </motion.div>

            );

          })}

        </div>

      </div>

      {/* Footer */}

      <div className="border-t border-[#313643] bg-[#1A1E25] px-6 py-4">

        <div className="flex items-center justify-between">

          <div>

            <p className="font-semibold text-white">
              Configuration Status
            </p>

            <p className="mt-1 text-xs text-gray-400">
              All system preferences are synchronized successfully.
            </p>

          </div>

          <span className="rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-xs font-semibold text-green-400">
            Synced
          </span>

        </div>

      </div>

    </motion.div>
  );
}

export default SystemPreferences;