import { motion } from "framer-motion";
import {
  ShieldCheck,
  UserCircle2,
  Mail,
  Building2,
  BadgeCheck,
  Clock3,
  Activity,
  ChevronRight,
} from "lucide-react";

function AdminProfileCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45 }}
      whileHover={{ y: -4 }}
      className="overflow-hidden rounded-3xl border border-[#313643] bg-[#1F232A] shadow-xl"
    >
      {/* Header */}
      <div className="relative overflow-hidden border-b border-[#313643]">

        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-blue-500/5" />

        <div className="relative p-6">

          <div className="flex items-start gap-5">

            {/* Avatar */}
            <div className="relative">

              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-sky-500/10 border border-cyan-500/20">

                <UserCircle2 className="h-12 w-12 text-cyan-400" />

              </div>

              <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-[#1F232A] bg-green-400 animate-pulse" />

            </div>

            {/* Details */}
            <div className="flex-1">

              <div className="flex items-center gap-2">

                <h2 className="text-xl font-bold text-white">
                  Pradeep Kumar
                </h2>

                <span className="rounded-full border border-green-500/20 bg-green-500/10 px-2 py-1 text-[11px] font-semibold text-green-400">
                  Online
                </span>

              </div>

              <p className="mt-2 text-sm text-gray-400">
                Refinery Operations Administrator
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-2">

                <ShieldCheck className="h-4 w-4 text-cyan-400" />

                <span className="text-xs font-semibold text-cyan-300">
                  Enterprise Administrator
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Info */}
      <div className="space-y-3 p-6">

        {[
          {
            icon: BadgeCheck,
            label: "Employee ID",
            value: "HPCL-47291",
          },
          {
            icon: Building2,
            label: "Department",
            value: "Information Systems",
          },
          {
            icon: Mail,
            label: "Email",
            value: "admin@hpclphoenix.com",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <motion.div
              whileHover={{ x: 3 }}
              key={item.label}
              className="flex items-center justify-between rounded-2xl border border-[#313643] bg-[#262B35] p-4"
            >
              <div className="flex items-center gap-4">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10">

                  <Icon className="h-5 w-5 text-cyan-400" />

                </div>

                <div>

                  <p className="text-xs uppercase tracking-wider text-gray-500">
                    {item.label}
                  </p>

                  <p className="mt-1 text-sm font-medium text-white">
                    {item.value}
                  </p>

                </div>

              </div>

              <ChevronRight className="h-4 w-4 text-gray-500" />

            </motion.div>
          );
        })}

      </div>

      {/* Bottom Stats */}
      <div className="border-t border-[#313643] bg-[#1A1E25]">

        <div className="grid grid-cols-2">

          <div className="border-r border-[#313643] p-5">

            <div className="flex items-center gap-3">

              <Clock3 className="h-5 w-5 text-amber-400" />

              <div>

                <p className="text-xs uppercase tracking-wider text-gray-500">
                  Last Login
                </p>

                <p className="mt-1 text-sm font-semibold text-white">
                  Today · 08:42
                </p>

              </div>

            </div>

          </div>

          <div className="p-5">

            <div className="flex items-center gap-3">

              <Activity className="h-5 w-5 text-green-400" />

              <div>

                <p className="text-xs uppercase tracking-wider text-gray-500">
                  Session
                </p>

                <p className="mt-1 text-sm font-semibold text-green-400">
                  Active
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </motion.div>
  );
}

export default AdminProfileCard;