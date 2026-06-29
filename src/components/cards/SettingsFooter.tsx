import { motion } from "framer-motion";
import {
  RotateCcw,
  Save,
  CheckCircle2,
} from "lucide-react";

function SettingsFooter() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="
        rounded-3xl
        border
        border-[#313643]
        bg-[#1F232A]
        px-8
        py-6
      "
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

        {/* Left */}

        <div className="flex items-center gap-3">

          <CheckCircle2
            size={22}
            className="text-green-400"
          />

          <div>

            <h3 className="font-semibold text-white">
              Configuration Status
            </h3>

            <p className="text-sm text-gray-400 mt-1">
              Changes are stored locally until you save them.
            </p>

          </div>

        </div>

        {/* Right */}

        <div className="flex gap-4">

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="
              flex
              items-center
              gap-2
              rounded-xl
              border
              border-[#313643]
              bg-[#262B35]
              px-6
              py-3
              text-gray-300
              transition-all
              hover:border-gray-500
            "
          >
            <RotateCcw size={18} />

            Reset Changes
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="
              flex
              items-center
              gap-2
              rounded-xl
              bg-gradient-to-r
              from-orange-500
              to-orange-400
              px-7
              py-3
              font-semibold
              text-white
              shadow-lg
            "
          >
            <Save size={18} />

            Save Changes
          </motion.button>

        </div>

      </div>

    </motion.div>
  );
}

export default SettingsFooter;