import { motion } from "framer-motion";
import { Settings2 } from "lucide-react";

function SettingsHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="
        rounded-3xl
        border
        border-[#313643]
        bg-[#1F232A]
        p-8
        relative
        overflow-hidden
      "
    >
      {/* Background Glow */}

      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-orange-500/5" />

      <div className="relative flex items-start justify-between">

        <div>

          <div className="flex items-center gap-3">

            <div
              className="
                w-14
                h-14
                rounded-2xl
                bg-cyan-500/10
                flex
                items-center
                justify-center
              "
            >
              <Settings2
                size={28}
                className="text-cyan-400"
              />
            </div>

            <div>

              <h1 className="text-4xl font-bold text-white">
                Settings
              </h1>

              <p className="text-gray-400 mt-1">
                Configure refinery administration and
                application preferences.
              </p>

            </div>

          </div>

        </div>

        <div
          className="
            px-4
            py-2
            rounded-full
            bg-emerald-500/10
            border
            border-emerald-500/20
            text-emerald-400
            font-semibold
            text-sm
          "
        >
          ● Configuration Mode
        </div>

      </div>
    </motion.div>
  );
}

export default SettingsHeader;