import { motion } from "framer-motion";
import {
  UserCircle2,
  BellRing,
  ShieldCheck,
  SlidersHorizontal,
  Mail,
  Building2,
  BadgeCheck,
  RefreshCw,
  Globe,
  Clock3,
  Smartphone,
  Monitor,
  Lock,
  KeyRound,
} from "lucide-react";

function SettingsOverview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="overflow-hidden rounded-3xl border border-[#313643] bg-[#1F232A] shadow-xl"
    >
      {/* Header */}

      <div className="relative border-b border-[#313643]">

        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-blue-500/10" />

        <div className="relative px-8 py-6">

          <h2 className="text-2xl font-bold text-white">
            System Configuration
          </h2>

          <p className="mt-2 text-gray-400">
            Manage administrator profile, notifications,
            security and refinery preferences.
          </p>

        </div>

      </div>

      {/* Grid */}

      <div className="grid lg:grid-cols-2">

        {/* USER */}

        <div className="border-r border-b border-[#313643] p-7">

          <div className="flex items-center gap-3 mb-6">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10">

              <UserCircle2 className="h-6 w-6 text-cyan-400" />

            </div>

            <div>

              <h3 className="font-semibold text-white">
                Administrator
              </h3>

              <p className="text-sm text-gray-400">
                User profile information
              </p>

            </div>

          </div>

          <div className="space-y-4">

            <Row
              icon={<BadgeCheck className="h-4 w-4 text-cyan-400" />}
              label="Employee ID"
              value="HPCL-47291"
            />

            <Row
              icon={<Building2 className="h-4 w-4 text-cyan-400" />}
              label="Department"
              value="Information Systems"
            />

            <Row
              icon={<Mail className="h-4 w-4 text-cyan-400" />}
              label="Email"
              value="admin@hpclphoenix.com"
            />

          </div>

        </div>

        {/* PREFERENCES */}

        <div className="border-b border-[#313643] p-7">

          <div className="flex items-center gap-3 mb-6">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10">

              <SlidersHorizontal className="h-6 w-6 text-purple-400" />

            </div>

            <div>

              <h3 className="font-semibold text-white">
                Preferences
              </h3>

              <p className="text-sm text-gray-400">
                Dashboard behaviour
              </p>

            </div>

          </div>

          <div className="space-y-4">

            <Row
              icon={<RefreshCw className="h-4 w-4 text-purple-400" />}
              label="Auto Refresh"
              value="Enabled"
            />

            <Row
              icon={<Clock3 className="h-4 w-4 text-purple-400" />}
              label="Interval"
              value="5 Seconds"
            />

            <Row
              icon={<Globe className="h-4 w-4 text-purple-400" />}
              label="Time Zone"
              value="IST"
            />

          </div>

        </div>
                {/* NOTIFICATIONS */}

        <div className="border-r border-[#313643] p-7">

          <div className="flex items-center gap-3 mb-6">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10">

              <BellRing className="h-6 w-6 text-amber-400" />

            </div>

            <div>

              <h3 className="font-semibold text-white">
                Notifications
              </h3>

              <p className="text-sm text-gray-400">
                Communication channels
              </p>

            </div>

          </div>

          <div className="space-y-4">

            <Row
              icon={<Mail className="h-4 w-4 text-amber-400" />}
              label="Email Alerts"
              value="Enabled"
            />

            <Row
              icon={<Smartphone className="h-4 w-4 text-amber-400" />}
              label="SMS Alerts"
              value="Disabled"
            />

            <Row
              icon={<Monitor className="h-4 w-4 text-amber-400" />}
              label="Desktop Alerts"
              value="Enabled"
            />

          </div>

        </div>

        {/* SECURITY */}

        <div className="p-7">

          <div className="flex items-center gap-3 mb-6">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10">

              <ShieldCheck className="h-6 w-6 text-emerald-400" />

            </div>

            <div>

              <h3 className="font-semibold text-white">
                Security
              </h3>

              <p className="text-sm text-gray-400">
                Authentication & access
              </p>

            </div>

          </div>

          <div className="space-y-4">

            <Row
              icon={<Lock className="h-4 w-4 text-emerald-400" />}
              label="Two Factor"
              value="Enabled"
            />

            <Row
              icon={<KeyRound className="h-4 w-4 text-emerald-400" />}
              label="Password Expiry"
              value="90 Days"
            />

            <Row
              icon={<Clock3 className="h-4 w-4 text-emerald-400" />}
              label="Session Timeout"
              value="30 Minutes"
            />

          </div>

        </div>

      </div>

      {/* Footer */}

      <div className="border-t border-[#313643] bg-[#1A1E25] px-8 py-5">

        <div className="flex items-center justify-between">

          <div>

            <p className="font-semibold text-white">
              Configuration Status
            </p>

            <p className="mt-1 text-sm text-gray-400">
              All refinery administration settings are synchronized.
            </p>

          </div>

          <span className="rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-xs font-semibold text-green-400">
            Healthy
          </span>

        </div>

      </div>

    </motion.div>
  );
}

/* ---------- Reusable Row ---------- */

type RowProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
};

function Row({ icon, label, value }: RowProps) {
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
        transition-all
        duration-300
      "
    >
      <div className="flex items-center gap-3">

        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1F232A]">
          {icon}
        </div>

        <span className="text-sm text-gray-300">
          {label}
        </span>

      </div>

      <span className="font-medium text-white">
        {value}
      </span>

    </motion.div>
  );
}

export default SettingsOverview;