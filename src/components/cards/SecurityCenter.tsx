import { motion } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  KeyRound,
  Clock3,
  History,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

function SecurityCenter() {
  const [twoFA, setTwoFA] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      whileHover={{ y: -3 }}
      className="overflow-hidden rounded-3xl border border-[#313643] bg-[#1F232A] shadow-xl"
    >
      {/* Header */}
      <div className="relative overflow-hidden border-b border-[#313643]">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-transparent to-cyan-500/10" />

        <div className="relative flex items-center justify-between p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10">
              <ShieldCheck className="h-7 w-7 text-emerald-400" />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white">
                Security Operations Center
              </h2>

              <p className="mt-1 text-sm text-gray-400">
                Enterprise authentication & access protection
              </p>
            </div>
          </div>

          <span className="rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-xs font-semibold text-green-400">
            Protected
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="grid gap-6 lg:grid-cols-2 p-6">

        {/* Left Column */}
        <div className="space-y-4">

          {/* Security Score */}
          <div className="rounded-2xl border border-green-500/20 bg-gradient-to-r from-green-500/10 to-transparent p-5">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400">
                  Security Score
                </p>

                <h2 className="mt-2 text-4xl font-bold text-white">
                  98%
                </h2>

                <p className="mt-1 text-sm text-green-400">
                  Excellent Protection
                </p>
              </div>

              <ShieldCheck className="h-12 w-12 text-green-400" />
            </div>

            <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#111827]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "98%" }}
                transition={{ duration: 1.2 }}
                className="h-full rounded-full bg-gradient-to-r from-green-400 to-emerald-500"
              />
            </div>
          </div>

          {/* Two Factor */}
          <div className="flex items-center justify-between rounded-2xl border border-[#313643] bg-[#262B35] p-4">

            <div className="flex items-center gap-4">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10">
                <Lock className="h-5 w-5 text-cyan-400" />
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  Two-Factor Authentication
                </h3>

                <p className="text-xs text-gray-400">
                  Additional login verification
                </p>
              </div>

            </div>

            <button
              onClick={() => setTwoFA(!twoFA)}
              className={`relative h-7 w-14 rounded-full transition-all duration-300 ${
                twoFA ? "bg-cyan-500" : "bg-gray-600"
              }`}
            >
              <motion.span
                layout
                transition={{
                  type: "spring",
                  stiffness: 500,
                  damping: 30,
                }}
                className={`absolute top-1 h-5 w-5 rounded-full bg-white ${
                  twoFA ? "left-8" : "left-1"
                }`}
              />
            </button>

          </div>

        </div>

        {/* Right Column */}
        <div className="space-y-4">

          {[
            {
              icon: KeyRound,
              title: "Password Rotation",
              value: "Every 90 Days",
              color: "text-purple-400",
            },
            {
              icon: Clock3,
              title: "Session Timeout",
              value: "30 Minutes",
              color: "text-amber-400",
            },
            {
              icon: History,
              title: "Recent Login",
              value: "Today • 08:42 AM",
              color: "text-sky-400",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                whileHover={{ x: 3 }}
                className="flex items-center justify-between rounded-2xl border border-[#313643] bg-[#262B35] p-4"
              >
                <div className="flex items-center gap-4">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1F232A]">
                    <Icon className={`h-5 w-5 ${item.color}`} />
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-500">
                      {item.title}
                    </p>

                    <p className="mt-1 font-medium text-white">
                      {item.value}
                    </p>
                  </div>

                </div>

                <ChevronRight className="h-4 w-4 text-gray-500" />

              </motion.div>
            );
          })}

          {/* Footer Status */}
          <div className="flex items-center justify-between rounded-2xl border border-green-500/20 bg-green-500/10 p-4">

            <div className="flex items-center gap-3">

              <CheckCircle2 className="h-5 w-5 text-green-400" />

              <div>

                <p className="font-medium text-white">
                  Threat Monitoring
                </p>

                <p className="text-xs text-gray-400">
                  No active security incidents detected.
                </p>

              </div>

            </div>

            <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-semibold text-green-400">
              Healthy
            </span>

          </div>

        </div>

      </div>
    </motion.div>
  );
}

export default SecurityCenter;