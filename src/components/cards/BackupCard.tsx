import { motion } from "framer-motion";
import {
  DatabaseBackup,
  HardDrive,
  CalendarClock,
  Server,
  Download,
  CheckCircle2,
} from "lucide-react";

function BackupCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45 }}
      whileHover={{ y: -4 }}
      className="overflow-hidden rounded-2xl border border-[#313643] bg-[#1F232A] shadow-xl"
    >
      {/* Header */}
      <div className="border-b border-[#313643] bg-gradient-to-r from-cyan-500/10 via-sky-500/5 to-transparent p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/10">
            <DatabaseBackup className="h-7 w-7 text-cyan-400" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white">
              Backup Management
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Database protection & recovery
            </p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="space-y-4 p-6">
        {/* Last Backup */}
        <div className="rounded-xl border border-[#313643] bg-[#262B35] p-4 transition-all duration-300 hover:border-cyan-500/30">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-500/10">
              <CheckCircle2 className="h-5 w-5 text-green-400" />
            </div>

            <div className="flex-1">
              <p className="text-xs uppercase tracking-wide text-gray-500">
                Last Backup
              </p>

              <h3 className="mt-1 text-white font-semibold">
                Today • 02:15 AM
              </h3>
            </div>
          </div>
        </div>

        {/* Next Backup */}
        <div className="rounded-xl border border-[#313643] bg-[#262B35] p-4 transition-all duration-300 hover:border-cyan-500/30">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10">
              <CalendarClock className="h-5 w-5 text-amber-400" />
            </div>

            <div className="flex-1">
              <p className="text-xs uppercase tracking-wide text-gray-500">
                Next Backup
              </p>

              <h3 className="mt-1 text-white font-semibold">
                Tomorrow • 02:00 AM
              </h3>
            </div>
          </div>
        </div>

        {/* Database Size */}
        <div className="rounded-xl border border-[#313643] bg-[#262B35] p-4 transition-all duration-300 hover:border-cyan-500/30">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/10">
              <HardDrive className="h-5 w-5 text-purple-400" />
            </div>

            <div className="flex-1">
              <p className="text-xs uppercase tracking-wide text-gray-500">
                Database Size
              </p>

              <h3 className="mt-1 text-white font-semibold">
                2.84 TB
              </h3>
            </div>
          </div>
        </div>

        {/* Storage */}
        <div className="rounded-xl border border-[#313643] bg-[#262B35] p-4 transition-all duration-300 hover:border-cyan-500/30">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10">
              <Server className="h-5 w-5 text-sky-400" />
            </div>

            <div className="flex-1">
              <p className="text-xs uppercase tracking-wide text-gray-500">
                Storage Utilization
              </p>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#111827]">
                <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />
              </div>

              <p className="mt-2 text-sm text-gray-400">
                68% Used
              </p>
            </div>
          </div>
        </div>

        {/* Backup Button */}
        <motion.button
          whileHover={{
            scale: 1.02,
          }}
          whileTap={{
            scale: 0.98,
          }}
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-cyan-500/30"
        >
          <Download className="h-5 w-5" />
          Create Backup
        </motion.button>
      </div>
    </motion.div>
  );
}

export default BackupCard;