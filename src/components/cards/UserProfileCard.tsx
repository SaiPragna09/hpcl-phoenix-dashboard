import { motion } from "framer-motion";
import {
  User,
  BadgeCheck,
  Building2,
  ShieldCheck,
  Mail,
  Circle,
} from "lucide-react";

const profile = [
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
    icon: ShieldCheck,
    label: "Role",
    value: "System Administrator",
  },
  {
    icon: Mail,
    label: "Email",
    value: "admin@hpclphoenix.com",
  },
];

function UserProfileCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45 }}
      whileHover={{ y: -4 }}
      className="rounded-2xl border border-[#313643] bg-[#1F232A] shadow-xl overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-500/10 via-sky-500/5 to-transparent p-6 border-b border-[#313643]">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-2xl bg-[#262B35] border border-[#313643] flex items-center justify-center">
            <User className="h-8 w-8 text-cyan-400" />
          </div>

          <div className="flex-1">
            <h2 className="text-lg font-semibold text-white">
              Pradeep Kumar
            </h2>

            <p className="text-sm text-gray-400">
              Refinery Control Administrator
            </p>

            <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-green-500/10 border border-green-500/20 px-3 py-1">
              <Circle className="h-2 w-2 fill-green-400 text-green-400" />
              <span className="text-xs text-green-400 font-medium">
                Online
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="p-6 space-y-4">
        {profile.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-xl border border-[#313643] bg-[#262B35] p-4 transition-all duration-300 hover:border-cyan-500/30"
            >
              <div className="flex items-center gap-4">
                <div className="h-11 w-11 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-cyan-400" />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wide text-gray-500">
                    {item.label}
                  </p>

                  <p className="mt-1 text-sm font-medium text-white">
                    {item.value}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default UserProfileCard;