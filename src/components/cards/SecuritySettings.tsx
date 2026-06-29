import { motion } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  Clock3,
  KeyRound,
  History,
} from "lucide-react";
import { useState } from "react";

function SecuritySettings() {
  const [twoFactor, setTwoFactor] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="rounded-2xl border border-[#313643] bg-[#1F232A] shadow-xl"
    >
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-[#313643] px-6 py-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-500/10">
          <ShieldCheck className="h-5 w-5 text-red-400" />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white">
            Security Settings
          </h2>

          <p className="text-sm text-gray-400">
            Protect refinery systems with enterprise security controls.
          </p>
        </div>
      </div>

      <div className="space-y-4 p-6">
        {/* Two Factor */}
        <div className="flex items-center justify-between rounded-xl border border-[#313643] bg-[#262B35] p-4 hover:border-cyan-500/30 transition-all">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10">
              <Lock className="h-5 w-5 text-cyan-400" />
            </div>

            <div>
              <h3 className="text-white font-medium">
                Two-Factor Authentication
              </h3>

              <p className="text-sm text-gray-400">
                Require an additional verification step during login.
              </p>
            </div>
          </div>

          <button
            onClick={() => setTwoFactor(!twoFactor)}
            className={`relative h-7 w-14 rounded-full transition-all duration-300 ${
              twoFactor ? "bg-cyan-500" : "bg-gray-600"
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all duration-300 ${
                twoFactor ? "left-8" : "left-1"
              }`}
            />
          </button>
        </div>

        {/* Session Timeout */}
        <div className="rounded-xl border border-[#313643] bg-[#262B35] p-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10">
              <Clock3 className="h-5 w-5 text-amber-400" />
            </div>

            <div className="flex-1">
              <h3 className="font-medium text-white">
                Session Timeout
              </h3>

              <p className="text-sm text-gray-400">
                Automatically log out inactive users.
              </p>
            </div>

            <select className="rounded-lg border border-[#313643] bg-[#1F232A] px-3 py-2 text-sm text-white outline-none">
              <option>15 Minutes</option>
              <option>30 Minutes</option>
              <option>1 Hour</option>
              <option>2 Hours</option>
            </select>
          </div>
        </div>

        {/* Password Expiry */}
        <div className="rounded-xl border border-[#313643] bg-[#262B35] p-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10">
              <KeyRound className="h-5 w-5 text-purple-400" />
            </div>

            <div className="flex-1">
              <h3 className="font-medium text-white">
                Password Expiry
              </h3>

              <p className="text-sm text-gray-400">
                Password rotation policy for refinery operators.
              </p>
            </div>

            <span className="rounded-lg bg-green-500/10 border border-green-500/20 px-3 py-1 text-sm font-medium text-green-400">
              Every 90 Days
            </span>
          </div>
        </div>

        {/* Login History */}
        <div className="rounded-xl border border-[#313643] bg-[#262B35] p-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/10">
              <History className="h-5 w-5 text-sky-400" />
            </div>

            <div className="flex-1">
              <h3 className="font-medium text-white">
                Login History
              </h3>

              <p className="text-sm text-gray-400">
                Last successful authentication recorded.
              </p>
            </div>

            <div className="text-right">
              <p className="text-sm font-semibold text-white">
                Today
              </p>

              <p className="text-xs text-gray-400">
                08:42 AM
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default SecuritySettings;