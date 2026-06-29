import { motion } from "framer-motion";
import {
  Activity,
  Bell,
  Clock3,
  ShieldCheck,
  Siren,
  TrendingUp,
} from "lucide-react";

function OperationsStatusHeader() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -25,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.6,
      }}
      className="
      relative
      overflow-hidden
      rounded-3xl
      border
      border-slate-800
      bg-gradient-to-r
      from-slate-900
      via-slate-900
      to-slate-800
      p-8
      shadow-2xl
    "
    >
      {/* Glow */}

      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-red-500/10 blur-[90px]" />

      <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-cyan-500/10 blur-[90px]" />

      <div className="flex justify-between items-center flex-wrap gap-8">

        {/* LEFT */}

        <div>

          <div className="flex items-center gap-4">

            <motion.div
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
              }}
              className="
              w-4
              h-4
              rounded-full
              bg-red-500
            "
            />

            <span className="text-red-400 font-bold tracking-[0.35em]">
              LIVE CONTROL ROOM
            </span>

          </div>

          <h1 className="text-4xl font-bold text-white mt-4">

            Refinery Alert Operations Center

          </h1>

          <p className="text-slate-400 mt-3 max-w-2xl">

            Monitor critical refinery events, emergency
            notifications and operational incidents in
            real time.

          </p>

        </div>

        {/* RIGHT */}

        <div className="grid grid-cols-2 gap-5">

          {/* Active */}

          <div className="bg-slate-800/70 rounded-2xl p-5 w-44">

            <div className="flex justify-between">

              <Activity
                className="text-red-400"
                size={22}
              />

              <span className="text-red-400 text-sm">

                +12%

              </span>

            </div>

            <h2 className="text-3xl font-bold text-white mt-5">

              18

            </h2>

            <p className="text-slate-400 text-sm">

              Active Alerts

            </p>

          </div>

          {/* Response */}

          <div className="bg-slate-800/70 rounded-2xl p-5 w-44">

            <div className="flex justify-between">

              <Clock3
                className="text-cyan-400"
                size={22}
              />

              <span className="text-emerald-400 text-sm">

                SLA

              </span>

            </div>

            <h2 className="text-3xl font-bold text-white mt-5">

              3.8

            </h2>

            <p className="text-slate-400 text-sm">

              Avg Response (min)

            </p>

          </div>

          {/* Resolved */}

          <div className="bg-slate-800/70 rounded-2xl p-5 w-44">

            <div className="flex justify-between">

              <ShieldCheck
                className="text-emerald-400"
                size={22}
              />

              <TrendingUp
                className="text-emerald-400"
                size={18}
              />

            </div>

            <h2 className="text-3xl font-bold text-white mt-5">

              96%

            </h2>

            <p className="text-slate-400 text-sm">

              Resolution Rate

            </p>

          </div>

          {/* Critical */}

          <div className="bg-slate-800/70 rounded-2xl p-5 w-44">

            <div className="flex justify-between">

              <Siren
                className="text-orange-400"
                size={22}
              />

              <Bell
                className="text-orange-400"
                size={18}
              />

            </div>

            <h2 className="text-3xl font-bold text-white mt-5">

              4

            </h2>

            <p className="text-slate-400 text-sm">

              Critical Events

            </p>

          </div>

        </div>

      </div>

    </motion.div>
  );
}

export default OperationsStatusHeader;