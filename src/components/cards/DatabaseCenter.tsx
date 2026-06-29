import { motion } from "framer-motion";
import {
  Database,
  HardDrive,
  CalendarClock,
  ShieldCheck,
  Download,
  Activity,
  ChevronRight,
} from "lucide-react";

function DatabaseCenter() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      whileHover={{ y: -3 }}
      className="overflow-hidden rounded-3xl border border-[#313643] bg-[#1F232A] shadow-xl"
    >
      {/* Header */}
      <div className="relative border-b border-[#313643]">

        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-blue-500/10" />

        <div className="relative flex items-center justify-between px-8 py-6">

          <div className="flex items-center gap-4">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10">

              <Database className="h-7 w-7 text-cyan-400" />

            </div>

            <div>

              <h2 className="text-2xl font-bold text-white">
                Database Center
              </h2>

              <p className="mt-1 text-sm text-gray-400">
                Backup management & storage monitoring
              </p>

            </div>

          </div>

          <span className="rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-xs font-semibold text-green-400">
            Healthy
          </span>

        </div>

      </div>

      {/* Body */}

      <div className="grid lg:grid-cols-2 gap-8 p-8">

        {/* LEFT */}

        <div>

          <div className="rounded-2xl border border-[#313643] bg-[#262B35] p-6">

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-3">

                <HardDrive className="h-6 w-6 text-cyan-400" />

                <div>

                  <h3 className="font-semibold text-white">
                    Storage Utilization
                  </h3>

                  <p className="text-sm text-gray-400">
                    Primary Database Cluster
                  </p>

                </div>

              </div>

              <span className="text-xl font-bold text-cyan-400">
                68%
              </span>

            </div>

            <div className="mt-6 h-3 overflow-hidden rounded-full bg-[#111827]">

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "68%" }}
                transition={{ duration: 1.2 }}
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
              />

            </div>

            <div className="mt-3 flex justify-between text-sm text-gray-400">

              <span>2.84 TB Used</span>

              <span>4.20 TB Total</span>

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="space-y-4">

          <InfoRow
            icon={<CalendarClock className="h-5 w-5 text-amber-400" />}
            label="Last Backup"
            value="Today • 02:15 AM"
          />

          <InfoRow
            icon={<Activity className="h-5 w-5 text-green-400" />}
            label="Next Backup"
            value="Tomorrow • 02:00 AM"
          />

          <InfoRow
            icon={<ShieldCheck className="h-5 w-5 text-cyan-400" />}
            label="Replication"
            value="Active"
          />

        </div>

      </div>

      {/* Footer */}

      <div className="border-t border-[#313643] bg-[#1A1E25] p-6">

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="
            flex
            w-full
            items-center
            justify-center
            gap-3
            rounded-2xl
            bg-gradient-to-r
            from-cyan-500
            to-blue-600
            py-4
            text-white
            font-semibold
            shadow-lg
          "
        >

          <Download className="h-5 w-5" />

          Create Manual Backup

          <ChevronRight className="h-4 w-4" />

        </motion.button>

      </div>

    </motion.div>
  );
}

type InfoRowProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
};

function InfoRow({
  icon,
  label,
  value,
}: InfoRowProps) {
  return (
    <motion.div
      whileHover={{ x: 4 }}
      className="
        flex
        items-center
        justify-between
        rounded-2xl
        border
        border-[#313643]
        bg-[#262B35]
        px-5
        py-4
      "
    >
      <div className="flex items-center gap-3">

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1F232A]">
          {icon}
        </div>

        <span className="text-gray-300">
          {label}
        </span>

      </div>

      <span className="font-semibold text-white">
        {value}
      </span>

    </motion.div>
  );
}

export default DatabaseCenter;