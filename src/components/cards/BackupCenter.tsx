import { motion } from "framer-motion";
import {
  DatabaseBackup,
  Database,
  HardDrive,
  CalendarClock,
  Download,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

function BackupCenter() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="overflow-hidden rounded-3xl border border-[#313643] bg-[#1F232A] shadow-xl"
    >
      {/* Header */}
      <div className="relative border-b border-[#313643]">

        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-blue-500/10" />

        <div className="relative flex items-center gap-4 p-6">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10">
            <DatabaseBackup className="h-7 w-7 text-cyan-400" />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">
              Backup Center
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Enterprise database protection
            </p>
          </div>

        </div>

      </div>

      {/* Status */}

      <div className="space-y-4 p-6">

        <div className="flex items-center justify-between rounded-2xl border border-green-500/20 bg-green-500/10 p-4">

          <div className="flex items-center gap-3">

            <ShieldCheck className="h-6 w-6 text-green-400" />

            <div>

              <p className="text-sm font-semibold text-white">
                Backup Status
              </p>

              <p className="text-xs text-green-400">
                All systems healthy
              </p>

            </div>

          </div>

          <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-semibold text-green-400">
            ACTIVE
          </span>

        </div>

        {/* Storage */}

        <div className="rounded-2xl border border-[#313643] bg-[#262B35] p-5">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-3">

              <HardDrive className="h-5 w-5 text-cyan-400" />

              <span className="font-medium text-white">
                Storage Utilization
              </span>

            </div>

            <span className="text-sm text-cyan-400">
              68%
            </span>

          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#111827]">

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "68%" }}
              transition={{ duration: 1.3 }}
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
            />

          </div>

          <div className="mt-2 flex justify-between text-xs text-gray-500">

            <span>2.84 TB Used</span>

            <span>4.20 TB Total</span>

          </div>

        </div>

        {/* Details */}

        <div className="grid grid-cols-2 gap-4">

          <div className="rounded-2xl border border-[#313643] bg-[#262B35] p-4">

            <div className="flex items-center gap-3">

              <Database className="h-5 w-5 text-purple-400" />

              <div>

                <p className="text-xs uppercase tracking-wider text-gray-500">
                  Last Backup
                </p>

                <p className="mt-1 font-semibold text-white">
                  Today
                </p>

                <p className="text-xs text-gray-400">
                  02:15 AM
                </p>

              </div>

            </div>

          </div>

          <div className="rounded-2xl border border-[#313643] bg-[#262B35] p-4">

            <div className="flex items-center gap-3">

              <CalendarClock className="h-5 w-5 text-amber-400" />

              <div>

                <p className="text-xs uppercase tracking-wider text-gray-500">
                  Next Backup
                </p>

                <p className="mt-1 font-semibold text-white">
                  Tomorrow
                </p>

                <p className="text-xs text-gray-400">
                  02:00 AM
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Footer */}

      <div className="border-t border-[#313643] bg-[#1A1E25] p-5">

        <motion.button
          whileHover={{
            scale: 1.02,
          }}
          whileTap={{
            scale: 0.98,
          }}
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
            py-3
            font-semibold
            text-white
            shadow-lg
            transition-all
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

export default BackupCenter;